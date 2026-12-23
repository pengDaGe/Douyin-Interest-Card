import fs from 'fs';
import path from 'path';

const projectRoot = path.resolve(__dirname, '..');
const SAR_GAME_ASSET_FROM = 'src/components/sar-game/assets';
const SAR_GAME_ASSET_TO = 'assets';
const SAR_GAME_ASSETS_PLUGIN = 'sar-game-assets';
const SAR_GAME_ALIAS_KEY = '@';
const SAR_GAME_SRC_ALIAS = path.resolve(projectRoot, 'src');

type SarGameBuildConfig = Record<string, any>;
type ModifyViteConfigHandler = ((viteConfig: any, data: any) => void) | undefined;

export interface SarGameBuildOptions {
  assetFrom?: string;
  assetTo?: string;
  aliasKey?: string;
  aliasPath?: string;
  vitePluginName?: string;
}

const copyDirectory = (sourceDir: string, targetDir: string) => {
  if (!fs.existsSync(sourceDir)) {
    return;
  }

  fs.mkdirSync(targetDir, { recursive: true });

  for (const entry of fs.readdirSync(sourceDir, { withFileTypes: true })) {
    const sourcePath = path.join(sourceDir, entry.name);
    const targetPath = path.join(targetDir, entry.name);

    if (entry.isDirectory()) {
      copyDirectory(sourcePath, targetPath);
      continue;
    }

    if (sourcePath.endsWith('.js')) {
      continue;
    }

    fs.copyFileSync(sourcePath, targetPath);
  }
};

const getContentType = (filePath: string) => {
  if (filePath.endsWith('.wasm')) {
    return 'application/wasm';
  }

  if (filePath.endsWith('.js')) {
    return 'application/javascript';
  }

  return 'application/octet-stream';
};

const wrapModifyViteConfig = (
  original: ModifyViteConfigHandler,
  injected: (viteConfig: any, data: any) => void,
) => {
  return (viteConfig: any, data: any) => {
    original?.(viteConfig, data);
    injected(viteConfig, data);
  };
};

const ensureAlias = (viteConfig: any, aliasKey: string, aliasPath: string) => {
  viteConfig.resolve ??= {};
  const alias = viteConfig.resolve.alias;

  if (Array.isArray(alias)) {
    const hasAlias = alias.some(item => item?.find === aliasKey);
    if (!hasAlias) {
      alias.push({ find: aliasKey, replacement: aliasPath });
    }
    return;
  }

  viteConfig.resolve.alias = {
    ...(alias ?? {}),
    [aliasKey]: aliasPath,
  };
};

const createSarGameAssetsPlugin = (
  assetSourceDir: string,
  assetOutputDir: string,
  pluginName: string,
) => {
  return {
    name: pluginName,
    configureServer(server: any) {
      server.middlewares.use((req: any, res: any, next: () => void) => {
        const requestPath = decodeURIComponent((req.url || '').split('?')[0]);
        const assetPattern = new RegExp(`(?:^|/)${assetOutputDir}/([^?#]+)$`);
        const assetMatch = requestPath.match(assetPattern);

        if (!assetMatch) {
          next();
          return;
        }

        const fileName = assetMatch[1];
        const filePath = path.resolve(assetSourceDir, fileName);

        if (
          !filePath.startsWith(assetSourceDir + path.sep) ||
          filePath.endsWith('.js') ||
          !fs.existsSync(filePath) ||
          fs.statSync(filePath).isDirectory()
        ) {
          next();
          return;
        }

        res.setHeader('Content-Type', getContentType(filePath));
        fs.createReadStream(filePath).pipe(res);
      });
    },
    writeBundle(outputOptions: any) {
      const outputDir = outputOptions?.dir ?? path.resolve(projectRoot, 'dist');
      // tt 小程序构建时产物在 dist-tt/ , pc-sdk 时在 dist/，assets 需要放到 pages/index/ 下
      const outputName = path.basename(path.resolve(outputDir));
      const isTT = outputName === 'dist-tt' || outputName === 'dist';
      const targetDir = isTT
        ? path.join(outputDir, 'pages', 'index', assetOutputDir)
        : path.join(outputDir, assetOutputDir);
      copyDirectory(assetSourceDir, targetDir);
    },
  };
};

const appendVitePlugin = (plugins: any[], plugin: any) => {
  if (plugins.some(item => item?.name === plugin.name)) {
    return plugins;
  }

  return [...plugins, plugin];
};

export function withSarGameBuild(
  baseConfig: SarGameBuildConfig,
  options: SarGameBuildOptions = {},
): SarGameBuildConfig {
  const assetFrom = options.assetFrom ?? SAR_GAME_ASSET_FROM;
  const assetTo = options.assetTo ?? SAR_GAME_ASSET_TO;
  const aliasKey = options.aliasKey ?? SAR_GAME_ALIAS_KEY;
  const aliasPath = options.aliasPath ?? SAR_GAME_SRC_ALIAS;
  const vitePluginName = options.vitePluginName ?? SAR_GAME_ASSETS_PLUGIN;
  const assetSourceDir = path.resolve(projectRoot, assetFrom);
  const compiler =
    typeof baseConfig.compiler === 'string'
      ? { type: baseConfig.compiler }
      : { ...(baseConfig.compiler ?? {}), type: 'vite' };
  const vitePlugin = createSarGameAssetsPlugin(assetSourceDir, assetTo, vitePluginName);

  return {
    ...baseConfig,
    alias: {
      ...(baseConfig.alias ?? {}),
      [aliasKey]: aliasPath,
    },
    modifyViteConfig: wrapModifyViteConfig(baseConfig.modifyViteConfig, viteConfig => {
      ensureAlias(viteConfig, aliasKey, aliasPath);
    }),
    compiler: {
      ...compiler,
      vitePlugins: appendVitePlugin(compiler.vitePlugins ?? [], vitePlugin),
    },
  };
}
