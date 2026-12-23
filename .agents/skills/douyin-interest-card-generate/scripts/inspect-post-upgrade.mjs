#!/usr/bin/env node
import { existsSync, readFileSync, readdirSync, realpathSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { isDeepStrictEqual, parseArgs } from 'node:util';
import { fileURLToPath } from 'node:url';

const templates = fileURLToPath(new URL('../templates/', import.meta.url));
// Lynx deliveries ship only templates/microapp-lynx; WebView deliveries ship only templates/taro.
const mainTemplateName = existsSync(path.join(templates, 'microapp-lynx', 'package.json')) ? 'microapp-lynx' : 'taro';
const configFile = /^(?:\.npmrc|(?:babel|eslint|postcss)\.config\.[a-z]+|(?:turbo|tsconfig|project)(?:\.[\w-]+)*\.json)$/u;
const entryPoint = /^(?:(?:build|dev|lint|pack|verify)(?::|$)|check-routes$|validate-feed-card$)/u;
const toolchain = /^(?:@open-dy\/(?:vibecoding-cli|vibecoding-sdk-(?:taro|opencard)|opencard-taro)|@tarojs\/.+|turbo|eslint|typescript)$/u;
const dependencyFields = ['dependencies', 'devDependencies', 'optionalDependencies'];
const workspaceName = 'pnpm-workspace.yaml';
const schemaName = 'custom-card-schema.json';
const routingFile = 'config/card-routing.json';
const devRestartTriggerIds = new Set([
  'DEPENDENCY_DECLARATION', 'PARENT_DEPENDENCY', 'DEPENDENCY_UNRESOLVED', 'MANIFEST_SETTING',
  'PATCH_MISSING', 'LOCAL_REFERENCE_REVIEW', 'ROOT_WORKSPACE_REVIEW', 'OPENCARD_WORKSPACE_REVIEW',
  'SCRIPT_ENTRY_DIFFERS', 'SCRIPT_TARGET_MISSING', 'FILE_DIFFERS',
]);
const legacyLucideGuidance = '存在旧图标别名 `paths["lucide-taro"]`（指向本地 `icons`）：在 `package.json` 声明 `@open-dy/lucide-taro` 后，将 `src/` 中的 `lucide-taro` 导入改为 `@open-dy/lucide-taro`，并删除该 `paths` 别名。';
const help = 'Usage: node inspect-post-upgrade.mjs --project <card-app root> [--format markdown|json]\nDefault format: markdown';
const isMissingRouting = item => item.id === 'FILE_MISSING' && item.file === routingFile;

function inside(root, file) {
  const relative = path.relative(root, file);
  return relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
}

// Restrict reads to explicit engineering files, including when a file is a symlink.
function localFile(root, relative) {
  const file = path.resolve(root, relative);
  const allowed = value => inside(root, value) && !path.relative(root, value).split(path.sep).includes('src');
  if (!allowed(file)) throw new Error('path is outside the supported inspection scope');
  try {
    const real = realpathSync(file);
    if (!allowed(real)) throw new Error('symlink is outside the supported inspection scope');
    if (!statSync(real).isFile()) throw new Error('expected a file');
    return real;
  } catch (error) {
    if (error.code === 'ENOENT' || error.code === 'ENOTDIR') return null;
    throw error;
  }
}

function workspacePatterns(text) {
  // Recognize simple pnpm package lists. Leave YAML aliases and complex values for review.
  const lines = text.split(/\r?\n/u);
  const start = lines.findIndex(line => /^packages\s*:/u.test(line));
  if (start < 0) return null;
  const tail = lines[start].replace(/^packages\s*:\s*/u, '').replace(/\s+#.*$|^#.*$/u, '').trim();
  let values = [];
  if (tail) {
    if (!tail.startsWith('[') || !tail.endsWith(']')) return null;
    values = tail.slice(1, -1).split(',').map(value => value.trim()).filter(Boolean);
  } else {
    for (const line of lines.slice(start + 1)) {
      if (/^\s*(?:#.*)?$/u.test(line)) continue;
      if (/^[\w-]+\s*:/u.test(line)) break;
      const item = line.match(/^\s*-\s+(.+?)\s*$/u);
      if (!item) return null;
      values.push(item[1].replace(/\s+#.*$/u, ''));
    }
  }
  const patterns = values.map(value => value.replace(/^(['"])(.*?)\1$/u, '$2'));
  return patterns.every(value => /^!?[\w./*?@+-]+$/u.test(value)) ? patterns : null;
}

function findWorkspace(root) {
  for (let dir = root; ; dir = path.dirname(dir)) {
    const file = localFile(dir, workspaceName);
    if (file) return { file: path.join(dir, workspaceName), root: dir, patterns: workspacePatterns(readFileSync(file, 'utf8')) };
    if (path.dirname(dir) === dir) return null;
  }
}

function workspaceMembership(workspace, root) {
  if (!workspace) return false;
  if (workspace.root === root) return true;
  if (!workspace.patterns || typeof path.posix.matchesGlob !== 'function') return null;
  const relative = path.relative(workspace.root, root).split(path.sep).join('/');
  return workspace.patterns.some(pattern => !pattern.startsWith('!') && path.posix.matchesGlob(relative, pattern)) &&
    !workspace.patterns.some(pattern => pattern.startsWith('!') && path.posix.matchesGlob(relative, pattern.slice(1)));
}

function declarations(manifest) {
  return Object.assign({}, ...dependencyFields.map(field => manifest[field]));
}

function dependencySource(value) {
  if (typeof value !== 'string') return null;
  return /^[\w@./:^~*+ -]+$/u.test(value) && !value.includes('://') ? value : 'custom source';
}

function installedPackage(root, name) {
  const fromProject = createRequire(path.join(root, 'package.json'));
  try {
    let manifest;
    try {
      manifest = fromProject.resolve(`${name}/package.json`);
    } catch {
      // Some SDKs export their public entry but do not export package.json.
      const entry = fromProject.resolve(name);
      for (let dir = path.dirname(entry); path.dirname(dir) !== dir; dir = path.dirname(dir)) {
        const file = localFile(dir, 'package.json');
        if (!file) continue;
        const metadata = JSON.parse(readFileSync(file, 'utf8'));
        if (metadata.name && metadata.version) {
          manifest = file;
          break;
        }
      }
    }
    if (!manifest) return null;
    const { name: installedName, version } = JSON.parse(readFileSync(manifest, 'utf8'));
    const direct = fromProject.resolve.paths(name)?.find(dir => {
      try {
        return realpathSync(path.join(dir, name)) === realpathSync(path.dirname(manifest));
      } catch {
        return false;
      }
    });
    return { name: installedName, version, manifest, fromParent: Boolean(direct && !inside(root, direct)) };
  } catch {
    return null;
  }
}

function scriptReferences(command = '') {
  // Trace literal repo script paths and simple local pnpm / Turbo calls. Never evaluate shell.
  const files = [...command.matchAll(/(?:^|[\s'"=&|;])(?:\.\/)?(scripts\/[\w./-]+\.(?:[cm]?js|[cm]?ts|sh))(?=$|[\s'";&|])/gu)]
    .map(match => match[1]).filter(file => !file.split('/').includes('..'));
  const localCalls = [...command.matchAll(/(?:^|[;&|]\s*)pnpm\s+(?:run\s+)?([\w:-]+)\b|\bturbo\s+[^;&|]*?\brun\s+([\w:-]+)/gu)]
    .map(match => match[1] ?? match[2])
    .filter(name => entryPoint.test(name));
  return { files: [...new Set(files)], scripts: [...new Set(localCalls)] };
}

function hasLegacyLucideAlias(text) {
  // tsconfig.json allows JSON comments and trailing commas. Preserve quoted strings in both passes.
  const withoutComments = text.replace(/"(?:[^"\\]|\\.)*"|\/\*[\s\S]*?\*\/|\/\/[^\r\n]*/gu,
    token => token.startsWith('"') ? token : ' ');
  const json = withoutComments.replace(/"(?:[^"\\]|\\.)*"|,\s*(?=[}\]])/gu,
    token => token.startsWith('"') ? token : '');
  try {
    const aliases = JSON.parse(json.replace(/^\uFEFF/u, ''))?.compilerOptions?.paths?.['lucide-taro'];
    return Array.isArray(aliases) && aliases.includes('icons');
  } catch {
    return false;
  }
}

function inspect(root) {
  const findings = [];
  const add = (id, file, message, details = {}) => findings.push({ id, file, message, ...details });
  const mainTemplate = path.join(templates, mainTemplateName);
  const openCardTemplate = path.join(templates, 'fragments/opencard');
  const mainManifest = JSON.parse(readFileSync(path.join(mainTemplate, 'package.json'), 'utf8'));
  const openCardManifest = JSON.parse(readFileSync(path.join(openCardTemplate, 'package.json'), 'utf8'));
  const templateSchema = JSON.parse(readFileSync(path.join(mainTemplate, 'feed', schemaName), 'utf8'));
  const postTemplateInputs = [
    [`templates/${mainTemplateName}/package.json`, declarations(mainManifest), ['@open-dy/vibecoding-sdk-taro', '@open-dy/vibecoding-cli']],
    ['templates/fragments/opencard/package.json', declarations(openCardManifest), ['@open-dy/vibecoding-sdk-opencard', '@open-dy/vibecoding-cli']],
    [`templates/${mainTemplateName}/feed/${schemaName}`, templateSchema.properties ?? {}, ['BgMusicUrl']],
  ];
  for (const [file, entries, keys] of postTemplateInputs) {
    const missing = keys.filter(key => !entries[key]);
    if (missing.length) add('TEMPLATE_POST_CAPABILITY_MISSING', file, 'The bundled template lacks a required post upgrade capability.', { missing });
  }
  const postSupported = findings.length === 0;
  const projectPath = (dir, name) => path.relative(root, path.join(dir, name)).split(path.sep).join('/');
  const locate = (dir, name) => {
    try {
      return localFile(dir, name);
    } catch (error) {
      add('FILE_UNREADABLE', projectPath(dir, name), error.code ?? error.message);
      return false;
    }
  };
  const read = (dir, name, { json = false, required = false, file = locate(dir, name) } = {}) => {
    const location = projectPath(dir, name);
    try {
      if (!file) {
        if (file === null && required) add('FILE_MISSING', location, 'Required project file is missing.');
        return null;
      }
      const text = readFileSync(file, 'utf8');
      if (!json) return text;
      const data = JSON.parse(text);
      if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('expected a JSON object');
      return data;
    } catch (error) {
      add('FILE_UNREADABLE', location, error instanceof SyntaxError ? 'Invalid JSON.' : (error.code ?? error.message));
      return null;
    }
  };

  function checkFiles(dir, template, scriptFiles) {
    const config = path.join(template, 'config');
    const names = readdirSync(template, { withFileTypes: true })
      .filter(entry => entry.isFile() && configFile.test(entry.name)).map(entry => entry.name);
    names.push(...readdirSync(config, { withFileTypes: true })
      .filter(entry => entry.isFile() && entry.name !== 'card-routing.json').map(entry => `config/${entry.name}`));
    for (const name of [...new Set([...names, ...scriptFiles])].sort()) {
      if (name.split('/').includes('src')) continue;
      const templateFile = localFile(template, name);
      const actual = read(dir, name, { required: true });
      if (actual === null || !templateFile) continue;
      const expected = readFileSync(templateFile, 'utf8');
      const differs = name === '.npmrc'
        ? expected.split(/\r?\n/u).map(line => line.trim())
          .filter(line => /^(?:registry|@[^:]+:registry|node-linker|public-hoist-pattern|shamefully-hoist)\s*=/u.test(line))
          .some(line => !actual.split(/\r?\n/u).map(item => item.trim()).includes(line))
        : actual.trim() !== expected.trim();
      if (differs) add('FILE_DIFFERS', projectPath(dir, name), 'Review this engineering file against the matching Skill template.', {
        template: path.relative(templates, templateFile).split(path.sep).join('/'),
        ...(dir === root && name === 'tsconfig.json' && hasLegacyLucideAlias(actual) ? { guidance: legacyLucideGuidance } : {}),
      });
    }
  }

  function checkProject(dir, template, target, scope) {
    const manifest = read(dir, 'package.json', { json: true, required: true });
    if (!manifest) return null;
    const manifestPath = projectPath(dir, 'package.json');
    const ownDeps = declarations(manifest);
    const targetDeps = declarations(target);
    const installed = {};
    const deps = new Set([...Object.keys(ownDeps), ...Object.keys(targetDeps)].filter(name => toolchain.test(name)));
    for (const name of [...deps].sort()) {
      if (ownDeps[name] !== targetDeps[name]) {
        add('DEPENDENCY_DECLARATION', manifestPath, 'Review the toolchain dependency against the matching template.', {
          dependency: name, declared: dependencySource(ownDeps[name]), expected: dependencySource(targetDeps[name]),
        });
      }
      installed[name] = installedPackage(dir, name);
      if (installed[name]?.fromParent && scope === 'opencard' && Object.hasOwn(targetDeps, name)) {
        add('PARENT_DEPENDENCY', manifestPath, 'OpenCard resolves this dependency from an ancestor installation.', {
          dependency: name, resolved: installed[name],
        });
      } else if (!installed[name] && Object.hasOwn(ownDeps, name) && /^@open-dy\//u.test(name)) {
        add('DEPENDENCY_UNRESOLVED', manifestPath, 'This SDK or CLI cannot be resolved from the project directory.', { dependency: name });
      }
    }
    for (const name of ['packageManager', 'pnpm']) {
      if (!isDeepStrictEqual(manifest[name], target[name])) {
        const keys = name === 'pnpm' ? [...new Set([...Object.keys(manifest.pnpm ?? {}), ...Object.keys(target.pnpm ?? {})])]
          .filter(key => !isDeepStrictEqual(manifest.pnpm?.[key], target.pnpm?.[key])).sort() : undefined;
        add('MANIFEST_SETTING', manifestPath, 'Review this package manager setting against the template.', { key: name, keys });
      }
    }
    const localRefs = Object.entries(manifest.pnpm?.patchedDependencies ?? {});
    for (const map of [ownDeps, manifest.pnpm?.overrides ?? {}]) {
      for (const [name, value] of Object.entries(map)) {
        if (typeof value === 'string' && value.startsWith('file:')) localRefs.push([name, value.slice(5)]);
      }
    }
    for (const [name, relative] of localRefs) {
      try {
        if (typeof relative !== 'string' || !localFile(dir, relative)) {
          add('PATCH_MISSING', manifestPath, 'A referenced local dependency or patch file is missing.', { dependency: name, reference: relative });
        }
      } catch {
        add('LOCAL_REFERENCE_REVIEW', manifestPath, 'Check this local dependency or patch reference manually.', { dependency: name });
      }
    }

    const scripts = {};
    const scriptFiles = new Set(scope === 'root' ? ['scripts/dev_run.sh', 'scripts/pack.sh'] : []);
    const scriptKeys = new Set([...Object.keys(target.scripts ?? {}), ...Object.keys(manifest.scripts ?? {})].filter(key => entryPoint.test(key)));
    for (const key of scriptKeys) {
      const actual = manifest.scripts?.[key];
      const refs = scriptReferences(typeof actual === 'string' ? actual : '');
      scripts[key] = refs;
      refs.files.forEach(file => scriptFiles.add(file));
      if (actual !== target.scripts?.[key]) {
        add('SCRIPT_ENTRY_DIFFERS', manifestPath, 'Review the actual command chain before changing this script.', {
          key: `scripts.${key}`, present: typeof actual === 'string', references: refs, templateCommand: target.scripts?.[key] ?? null,
        });
      }
      for (const called of refs.scripts) {
        if (typeof manifest.scripts?.[called] !== 'string') {
          add('SCRIPT_TARGET_MISSING', manifestPath, 'This entry calls another project script that is missing.', { key, called });
        }
      }
    }
    checkFiles(dir, template, scriptFiles);
    let workspace = null;
    let member = null;
    try {
      workspace = findWorkspace(dir);
      member = workspaceMembership(workspace, dir);
    } catch (error) {
      add('WORKSPACE_UNREADABLE', projectPath(dir, workspaceName), error.code ?? error.message);
    }
    if (scope === 'root' && workspace?.root !== dir) {
      add('ROOT_WORKSPACE_REVIEW', workspaceName, 'The template declares the service workspace in the app root.');
    }
    if (scope === 'opencard' && workspace && workspace.root !== dir && member !== false) {
      add('OPENCARD_WORKSPACE_REVIEW', workspace.file, member
        ? 'OpenCard belongs to an ancestor workspace. The current Skill template installs it independently.'
        : 'Cannot determine OpenCard workspace membership from this packages declaration.');
    }
    return { workspace: workspace?.file ?? null, workspaceMember: member,
      hasLockfile: Boolean(locate(dir, 'pnpm-lock.yaml')), installed, scripts };
  }

  const app = checkProject(root, mainTemplate, mainManifest, 'root');
  const openCard = checkProject(path.join(root, 'opencard'), openCardTemplate, openCardManifest, 'opencard');
  const routing = read(root, routingFile, { json: true, required: true });
  const serviceDomain = routing?.cardData?.serviceDomain ?? null;
  const isLocalCard = routing?.serverArtifacts?.serverFileEmpty === true &&
    routing?.serverArtifacts?.closedDomainServerFileEmpty === true;
  if (routing && !['open', 'closed'].includes(serviceDomain)) {
    add('SERVICE_DOMAIN_REVIEW', 'config/card-routing.json', 'Confirm the current service domain using project route evidence.', { serviceDomain });
  }
  if (routing && Object.hasOwn(routing, 'cardType') && !['interest', 'post'].includes(routing.cardType)) {
    add('CARD_TYPE_INVALID', 'config/card-routing.json', 'cardType must be interest or post when present.');
  }
  if (routing && (routing.version !== 1 || routing.cardData?.path !== '/api/dy_card/data' ||
      (routing.cardData?.routes !== undefined && (!Array.isArray(routing.cardData.routes) ||
        routing.cardData.routes.some(route => typeof route !== 'string' || !route.trim()) ||
        (isLocalCard && routing.cardData.routes.length > 0))))) {
    add('CARD_ROUTING_SHAPE', 'config/card-routing.json', 'Review version, cardData.path and cardData.routes against the routing contract.');
  }
  for (const service of serviceDomain === 'closed' && !isLocalCard ? ['server', 'closed-domain-server'] : ['server']) {
    const manifest = read(root, `${service}/package.json`, { json: true, required: true });
    if (manifest && manifest.name !== service) {
      add('SERVER_PACKAGE_NAME', `${service}/package.json`, 'Confirm that the package name matches the pnpm filter used by the project scripts.', {
        expected: service,
      });
    }
  }

  const schemas = [`scripts/schemas/${schemaName}`, `feed/${schemaName}`];
  const schemaFiles = schemas.map(name => [name, locate(root, name)]);
  const candidate = schemaFiles.find(([, file]) => file)?.[0] ?? null;
  let supportsBgMusicUrl = null;
  for (const [name, file] of schemaFiles) {
    const schema = read(root, name, { json: true, required: name.startsWith('feed/'), file });
    if (name === candidate && schema) supportsBgMusicUrl = Object.hasOwn(schema.properties ?? {}, 'BgMusicUrl');
    if (schema && !isDeepStrictEqual(schema, templateSchema)) {
      add('FEED_SCHEMA_DIFFERS', name, 'Review this project Feed Schema against the template.', { effectiveCandidate: name === candidate });
    }
  }
  if (supportsBgMusicUrl === false) {
    add('POST_SCHEMA_BGM_UNSUPPORTED', candidate, 'The selected project Feed Schema does not declare BgMusicUrl.');
  }
  const feed = read(root, 'feed/feed-card.json', { json: true, required: true });
  if (feed && (typeof feed.BgMusicUrl !== 'string' || !/^https:\/\/[^\s]+$/iu.test(feed.BgMusicUrl.trim()))) {
    add('POST_BGM_REVIEW', 'feed/feed-card.json', 'A post needs a valid HTTPS BgMusicUrl.');
  }
  const missingRouting = findings.findIndex(isMissingRouting);
  if (missingRouting > 0) findings.unshift(...findings.splice(missingRouting, 1));
  return {
    status: findings.length ? 'review' : 'no-findings', project: root,
    template: { postSupported },
    projects: { root: app, opencard: openCard },
    routing: { cardType: routing ? (Object.hasOwn(routing, 'cardType') ? routing.cardType : 'interest') : null,
      isCardTypeUpdating: routing?.isCardTypeUpdating ?? null, serviceDomain,
      route: routing?.cardData?.path ?? null },
    feedSchema: { candidate, fallback: candidate ? null : 'cli', supportsBgMusicUrl, eligible: ['open', 'closed'].includes(serviceDomain) },
    findings,
  };
}

const code = value => `\`${String(value).replace(/[`\r\n]/gu, ' ')}\``;
const codeList = values => values.map(code).join('、');

function findingText(item) {
  const { id, file, key, dependency, declared, expected, references, resolved } = item;
  const location = code(file);
  switch (id) {
    case 'TEMPLATE_POST_CAPABILITY_MISSING':
      return `${location} 缺少 ${codeList(item.missing)}。`;
    case 'SERVICE_DOMAIN_REVIEW':
      return `${location} 的服务域是 ${code(item.serviceDomain ?? '缺失')}。先核实现有卡片接口注册在哪个服务，再处理服务域配置。`;
    case 'CARD_TYPE_INVALID':
      return `${location} 的形态值无效。按现有升级状态核实 \`cardType\`，允许值为 \`interest\` 或 \`post\`。`;
    case 'CARD_ROUTING_SHAPE':
      return `${location} 的路由结构与契约不符。核对 \`version\`、\`cardData.path\` 和 \`cardData.routes\`。`;
    case 'SERVER_PACKAGE_NAME':
      return `${location} 的包名与模板中的 ${code(expected)} 不一致。先核对工程实际使用的 pnpm filter。`;
    case 'DEPENDENCY_DECLARATION':
      return `${location} 的 ${code(dependency)} 当前 ${declared === null ? '未声明' : code(declared)}，模板${expected === null ? '未声明' : `是 ${code(expected)}`}。`;
    case 'PARENT_DEPENDENCY':
      return `${location} 的 ${code(dependency)} 实际解析到了父级安装 ${code(resolved.version)}，位置在 ${code(resolved.manifest)}。`;
    case 'DEPENDENCY_UNRESOLVED':
      return `${location} 已声明 ${code(dependency)}，但从该工程目录解析不到它。`;
    case 'MANIFEST_SETTING':
      return `${location} 的 ${code(key)} 与模板有差异${item.keys?.length ? `，涉及 ${codeList(item.keys)}` : ''}。`;
    case 'PATCH_MISSING':
      return `${location} 引用的 ${code(dependency)} 本地文件不存在，路径是 ${code(item.reference ?? '无效路径')}。`;
    case 'LOCAL_REFERENCE_REVIEW':
      return `${location} 的 ${code(dependency)} 是无法静态核实的本地引用，需确认实际文件位置。`;
    case 'ROOT_WORKSPACE_REVIEW':
      return `${location} 未在项目根生效。核实服务端包实际归属的 workspace。`;
    case 'OPENCARD_WORKSPACE_REVIEW':
      return `${location} 的 OpenCard 安装边界需要核实，当前作品模板按独立项目安装 OpenCard。`;
    case 'WORKSPACE_UNREADABLE':
      return `${location} 无法读取，需核实 workspace 路径和文件权限。`;
    case 'SCRIPT_ENTRY_DIFFERS': {
      const chain = [...references.scripts, ...references.files];
      const actual = !item.present ? '项目未定义' : chain.length ? `项目当前引用 ${codeList(chain)}` : '项目当前命令与模板不同';
      return `${location} 的 ${code(key)}，${actual}。模板${item.templateCommand ? `使用 ${code(item.templateCommand)}` : '未定义这一项'}。`;
    }
    case 'SCRIPT_TARGET_MISSING':
      return `${location} 的 ${code(key)} 调用了未定义的脚本 ${code(item.called)}。`;
    case 'FILE_DIFFERS':
      return `${location} 和 ${code(item.template)} 不同。对照实际入口核对是否需要合并模板改动。${item.guidance ? ` ${item.guidance}` : ''}`;
    case 'FILE_MISSING':
      if (isMissingRouting(item)) return `缺少 ${location}：先核实现有卡片接口归属，再补路由配置。`;
      return `缺少 ${location}，核实是否为当前入口所需。`;
    case 'FILE_UNREADABLE':
      return `${location} 无法读取，检查文件内容或路径（${code(item.message)}）。`;
    case 'FEED_SCHEMA_DIFFERS':
      return `Feed Schema：${location}${item.effectiveCandidate ? ' 是实际优先使用的 Schema 且' : ' '}与模板不同，先处理后再用项目 Feed 校验入口复验。`;
    case 'POST_SCHEMA_BGM_UNSUPPORTED':
      return `Feed Schema：优先使用的 ${location} 缺少 \`BgMusicUrl\`，先同步支持该字段的 Schema，再用项目 Feed 校验入口复验。`;
    case 'POST_BGM_REVIEW':
      return `作品配乐：${location} 的 \`BgMusicUrl\` 缺失或格式无效，按作品配乐规则补齐有效 HTTPS 地址。`;
    default:
      return `${location} — ${item.message}`;
  }
}

function extraDependencyGroupKey(dependency, declared) {
  const scoped = dependency.match(/^@([^/]+)\/(.+)$/u);
  if (scoped && typeof declared === 'string' && declared.startsWith('file:')) {
    const [, scope, pkg] = scoped;
    const slug = `${scope}-${pkg}`;
    if (declared.includes(slug)) return declared.replace(slug, `${scope}-*`);
  }
  return declared;
}

function groupBy(items, getKey) {
  const groups = new Map();
  for (const item of items) {
    const key = getKey(item);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  }
  return groups;
}

function renderDependencySection(items) {
  const lines = [];
  const directIds = new Set([
    'PATCH_MISSING', 'LOCAL_REFERENCE_REVIEW', 'OPENCARD_WORKSPACE_REVIEW',
    'ROOT_WORKSPACE_REVIEW', 'WORKSPACE_UNREADABLE', 'PARENT_DEPENDENCY', 'DEPENDENCY_UNRESOLVED',
  ]);
  for (const item of items.filter(entry => directIds.has(entry.id))) {
    lines.push(`- ${findingText(item)}`);
  }
  const byFile = groupBy(items.filter(entry => !directIds.has(entry.id)), entry => entry.file);
  for (const [file, fileItems] of byFile) {
    const missing = [];
    const mismatch = [];
    const extra = [];
    const settings = [];
    for (const item of fileItems) {
      if (item.id === 'MANIFEST_SETTING') {
        settings.push(item.keys?.length ? `${code(item.key)} 差异：${codeList(item.keys)}` : `${code(item.key)} 与模板不同`);
      } else if (item.declared === null) {
        missing.push(`${code(item.dependency)} (${code(item.expected)})`);
      } else if (item.expected === null) {
        extra.push(item);
      } else {
        mismatch.push(`${code(item.dependency)} (${code(item.declared)} -> ${code(item.expected)})`);
      }
    }
    const settingSuffix = settings.length ? `；${settings.join('；')}` : '';
    if (missing.length) {
      lines.push(`- ${code(file)} 缺失：${missing.join('、')}${mismatch.length ? '' : settingSuffix}`);
    }
    if (mismatch.length) {
      lines.push(`- ${code(file)} 版本差异：${mismatch.join('、')}${settingSuffix}`);
    } else if (!missing.length && settings.length) {
      lines.push(`- ${code(file)} 配置差异：${settings.join('；')}`);
    }
    if (extra.length) {
      const extraGroups = groupBy(extra, item => extraDependencyGroupKey(item.dependency, item.declared));
      const formatted = [...extraGroups.entries()].map(([pattern, entries]) => [
        entries.length === 1 ? entries[0].declared : pattern,
        entries.map(entry => entry.dependency),
      ]);
      if (formatted.length === 1) {
        lines.push(`- ${code(file)} 模板未声明（${code(formatted[0][0])}）：${codeList(formatted[0][1])}`);
      } else {
        lines.push(`- ${code(file)} 模板未声明：`);
        for (const [label, deps] of formatted) {
          lines.push(`  - ${code(label)}：${codeList(deps)}`);
        }
      }
    }
  }
  return lines;
}

function renderConfigSection(items) {
  const lines = [];
  const diffs = items.filter(item => item.id === 'FILE_DIFFERS');
  const buckets = [
    [`根工程（对比 \`${mainTemplateName}/*\`）`, item => !item.file.startsWith('opencard/') && item.template.startsWith(`${mainTemplateName}/`)],
    ['OpenCard（对比 `fragments/opencard/*`）', item => item.file.startsWith('opencard/') && item.template.startsWith('fragments/opencard/')],
  ];
  const handled = new Set();
  for (const [label, match] of buckets) {
    const matched = diffs.filter(match);
    if (!matched.length) continue;
    matched.forEach(item => handled.add(item));
    lines.push(`- ${label}：${codeList(matched.map(item => item.file))}`);
    for (const item of matched.filter(entry => entry.guidance)) {
      lines.push(`  - ${code(item.file)} ${item.guidance}`);
    }
  }
  for (const item of diffs.filter(entry => !handled.has(entry))) {
    lines.push(`- ${code(item.file)}（对比 ${code(item.template)}）`);
    if (item.guidance) lines.push(`  - ${code(item.file)} ${item.guidance}`);
  }
  const missingFiles = items.filter(entry => entry.id === 'FILE_MISSING');
  if (missingFiles.length) {
    lines.push(`- 缺失文件（核实是否为当前入口所需）：${codeList(missingFiles.map(entry => entry.file))}`);
  }
  for (const item of items.filter(entry => entry.id !== 'FILE_DIFFERS' && entry.id !== 'FILE_MISSING')) {
    lines.push(`- ${findingText(item)}`);
  }
  return lines;
}

function renderScriptSection(items) {
  const lines = [];
  for (const item of items.filter(entry => entry.id === 'SCRIPT_TARGET_MISSING')) {
    lines.push(`- ${findingText(item)}`);
  }
  const byFile = groupBy(items.filter(entry => entry.id === 'SCRIPT_ENTRY_DIFFERS'), entry => entry.file);
  for (const [file, entries] of byFile) {
    lines.push(`- ${code(file)}：`);
    for (const item of entries) {
      const name = item.key.replace(/^scripts\./u, '');
      const chain = [...item.references.scripts, ...item.references.files];
      const actual = !item.present ? '未定义' : chain.length ? `引用 ${codeList(chain)}` : '命令不同';
      const expected = item.templateCommand ? code(item.templateCommand) : '模板未定义';
      lines.push(`  - ${code(name)}: ${actual} -> ${expected}`);
    }
  }
  return lines;
}

function markdownReport(report) {
  const { project, template, routing, feedSchema, findings } = report;
  const schemaLabel = feedSchema.candidate ? code(feedSchema.candidate) : 'CLI 内置 Schema（需核对 CLI 版本）';
  const lines = [
    '# 个人页作品升级预检',
    `工程 ${code(project)} | 形态 ${code(routing.cardType ?? '未知')} | 服务域 ${code(routing.serviceDomain ?? '未知')} | Feed Schema ${schemaLabel}`,
  ];
  const templateFindings = findings.filter(item => item.id === 'TEMPLATE_POST_CAPABILITY_MISSING');
  if (!template.postSupported) {
    lines.push('', '**先更新 Skill 模板，再复跑预检。** 当前模板缺少作品升级所需能力，下面只列能直接确认的工程问题。', '');
    lines.push(...templateFindings.map(item => `- ${findingText(item)}`), '');
  } else if (!findings.length) {
    lines.push('', '预检范围内未发现问题。可以继续按升级流程适配和验收。');
    return lines.join('\n');
  }

  const templateComparisons = new Set(['DEPENDENCY_DECLARATION', 'MANIFEST_SETTING', 'SCRIPT_ENTRY_DIFFERS',
    'FILE_DIFFERS', 'FEED_SCHEMA_DIFFERS', 'ROOT_WORKSPACE_REVIEW', 'OPENCARD_WORKSPACE_REVIEW']);
  const remaining = findings.filter(item => !isMissingRouting(item) && item.id !== 'TEMPLATE_POST_CAPABILITY_MISSING' &&
    (template.postSupported || item.guidance || !templateComparisons.has(item.id)));

  const priorityItems = [];
  const missingRouting = findings.find(isMissingRouting);
  if (missingRouting) priorityItems.push(findingText(missingRouting));
  const priorityIds = new Set([
    'SERVICE_DOMAIN_REVIEW', 'CARD_TYPE_INVALID', 'CARD_ROUTING_SHAPE', 'SERVER_PACKAGE_NAME',
    'POST_SCHEMA_BGM_UNSUPPORTED', 'FEED_SCHEMA_DIFFERS', 'POST_BGM_REVIEW',
  ]);
  for (const item of remaining.filter(entry => priorityIds.has(entry.id))) {
    priorityItems.push(findingText(item));
  }
  const needsDevRestart = template.postSupported && remaining.some(item => devRestartTriggerIds.has(item.id)
    || (item.id === 'FILE_MISSING' && !item.file.startsWith('feed/')));
  if (needsDevRestart) {
    priorityItems.push('迁移后重启：完成下述依赖、配置或启动脚本迁移并安装完依赖后，调用 `curl -fsS -X POST http://127.0.0.1:7983/dev/run -H \'Content-Type: application/json\' -d \'{"projectKey":"card-app"}\'` 重启一次开发服务（不要直接在终端运行 `pnpm dev` / `pnpm run dev`）。');
  }
  if (priorityItems.length) {
    lines.push('**阻塞与必做**：', ...priorityItems.map((text, index) => `${index + 1}. ${text}`));
  }

  const depIds = new Set([
    'PATCH_MISSING', 'LOCAL_REFERENCE_REVIEW', 'OPENCARD_WORKSPACE_REVIEW', 'ROOT_WORKSPACE_REVIEW',
    'WORKSPACE_UNREADABLE', 'PARENT_DEPENDENCY', 'DEPENDENCY_UNRESOLVED', 'DEPENDENCY_DECLARATION', 'MANIFEST_SETTING',
  ]);
  const configIds = new Set(['FILE_DIFFERS', 'FILE_MISSING', 'FILE_UNREADABLE']);
  const scriptIds = new Set(['SCRIPT_TARGET_MISSING', 'SCRIPT_ENTRY_DIFFERS']);

  const sections = [
    ['依赖与安装边界（修正后复跑预检核对包解析位置）', renderDependencySection(remaining.filter(item => depIds.has(item.id)))],
    ['配置文件差异（对照实际入口核对是否合并模板改动）', renderConfigSection(remaining.filter(item => configIds.has(item.id)))],
    ['脚本入口差异（格式：`script`: 当前 -> 模板；沿实际脚本适配并保留必要自定义步骤）', renderScriptSection(remaining.filter(item => scriptIds.has(item.id)))],
  ];
  for (const [title, body] of sections) {
    if (!body.length) continue;
    lines.push('', `## ${title}`, ...body);
  }
  return lines.join('\n').trimEnd();
}

let format = 'markdown';
try {
  const { values } = parseArgs({ options: {
    project: { type: 'string' },
    format: { type: 'string', default: format },
    help: { type: 'boolean', short: 'h' },
  } });
  if (values.help) {
    console.log(help);
  } else {
    format = values.format;
    if (!values.project?.trim() || !['json', 'markdown'].includes(values.format)) throw new Error(help);
    const root = realpathSync(values.project);
    if (!statSync(root).isDirectory()) throw new Error('--project must be the root directory of the card app.');
    const result = inspect(root);
    console.log(values.format === 'markdown' ? markdownReport(result) : JSON.stringify(result, null, 2));
    if (result.findings.length) process.exitCode = 1;
  }
} catch (error) {
  console.log(format === 'json'
    ? JSON.stringify({ status: 'error', error: error.message })
    : `# 个人页作品升级预检失败\n\n${error.message}`);
  process.exitCode = 2;
}
