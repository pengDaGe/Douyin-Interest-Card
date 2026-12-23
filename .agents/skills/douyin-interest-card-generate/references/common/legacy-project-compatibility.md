# 历史工程续改与按需升级

本文件约束已有 microapp、兴趣卡 / OpenCard 工程的续改。它优先于新项目初始化、补装模板和“配置缺失即未选择”的通用流程；不提供自动迁移脚本，也不授权重建或覆盖已有工程。

## 先区分新建与续改

先检查目标目录和代表性项目文件。目标目录中已有 `package.json`、源码、配置或服务端代码，即按**已有工程续改**处理；不能因目录不完整、缺少 `opencard/`、缺少 `@open-dy/vibecoding-sdk-taro`、`@open-dy/vibecoding-sdk-opencard` 与 `@open-dy/vibecoding-cli` 或缺少 `config/card-routing.json` 而当作新项目。

- 已有工程：不得运行 `init.sh` 覆盖工程；先按下文检查，再仅为本轮明确需要的能力升级。
- 新工程：才按具体场景 reference 执行初始化。
- 已有工程缺少 `config/card-routing.json`：标记为 `legacy-unknown`，不能据此推断开放域、封闭域或新项目 `unselected`，也不能触发初始化。

## 只读检查范围

先从根目录的 `package.json` 和已有的 `opencard/package.json` 定位实际命令。`config/`、`scripts/` 只读取与本轮改动有关的入口文件。

只检查足以判断本轮改动的文件，不读取、复制、解释或向上下文展开 `pnpm-lock.yaml` / 其他锁文件：

1. 工程形态及用户改动：根 `package.json`、`src/`、`opencard/`、服务端目录、Taro/build 配置；必要时查看相关文件的 Git diff。
2. 依赖能力：manifest 中实际声明的 `@open-dy/vibecoding-sdk-taro`、`@open-dy/vibecoding-sdk-opencard`、`@open-dy/vibecoding-cli`、`@open-dy/opencard-taro` 来源及版本约定；按包的公开导出、类型或已有调用确认所需 API 是否可用。不要从锁文件推断版本或手工修改锁文件。
3. 网络与服务端：现有 `Network` 的登录、请求头、路径和错误处理；CardData 模块注册、路由和真实实现目录。
4. 服务域与承载：若存在，读取 `config/card-routing.json`；检查卡片接口和实现、`OPEN_CARD_ID`、宿主是否实际渲染同一 OpenCard。目录名、旧对话、示例和单个配置缺失都不是服务域证据。

检查后先向用户简要说明工程现状、判定依据、拟改文件及验证方式，再实施无歧义的最小变更。若服务域、依赖兼容性或现有 Network 合并方式不能由工程证据确定，停止依赖该证据的写入，继续定向核对文件与真实接口，仍无法取得时列出具体缺失证据；不要猜测后继续。SAR 旧无参平台、owner/资源未接线和可修复的类型错误按 `${SKILL_DIR}/references/sar/sargame.md` 的接入支持路由处理，不把需要项目适配等同于无法实现或直接结束开发任务。

## 按需升级，保留现有实现

- 用户明确要求将已有兴趣卡升级为个人页作品时，先读取 `${SKILL_DIR}/references/common/upgrade-to-post.md`。现有入口已支持作品形态时直接复用，确需接入 SDK 或迁移入口时再执行下文的迁移清点。
- 依赖更新按 `fullstack.md`「依赖更新」执行：先对照当前已交付 Skill 的模板实现与完整依赖声明，确认本轮所需差异再局部合并，不查询远端最新版本来制定升级方案；用户明确指定的版本约定优先。
- 本轮没有升级需求或新增能力需求，且现有实现已满足要求时，不改源码、配置、依赖或工程结构。
- 新需求确需 `@open-dy/vibecoding-sdk-taro` 或 `@open-dy/vibecoding-sdk-opencard` 的能力时，从当前 Skill 对应模板读取依赖和接入代码；模板所配能力不足时报告具体缺口，不自行改装最新包。`@open-dy/vibecoding-cli` 只有在本轮确实调用其命令时才加入。
- 旧工程没有 `opencard/` 时，不得仅为“对齐当前模板”补装。只有本轮确实需要 OpenCard 且检查证据表明工程符合 `install-opencard.sh` 声明支持的最新模板前提时，才可使用该脚本；不满足脚本前提时按下文局部合并所需能力，不使用 `--force --reuse` 绕过兼容检查。合并边界无法确认时停止。
- 不整文件复制模板覆盖既有 `package.json`、Taro 配置、页面、Network、服务端模块或构建配置。修改前对照现有行为；可保留的实现继续保留，只合入本轮必需的代码。关键 Network 代码无法安全合并时停止。
- 涉及依赖或入口迁移时，必须按下方「升级范围清点方法与残留清理」先清点后改动，对每个文件给出保留、修改或删除的明确结论；只更新 manifest、只安装新依赖或只改 Network 都不算升级完成，废弃脚本、本地归档、配置件和 `pnpm` 字段残留必须同步清理。
- 如确需改变依赖声明，让 pnpm 按工程实际方式更新锁文件；不要手工编辑锁文件，也不要把锁文件内容贴入分析。用 `pnpm install --frozen-lockfile` 做机器校验，只报告通过或失败。

### 历史 streamSse 的错误与终态兼容检查

本轮涉及流式生成、SSE 故障或网络入口迁移时，检查小程序 / 落地页实际使用的 `Network.streamSse` 及其业务消费方。旧版自实现若声明 `onError`，却只订阅 `EventSourceTask.onMessage/onClose`，错误事件不会到达业务；若无条件将 close 转成成功完成，还会误处理 error 后 close、重复 close 和主动取消。即使依赖已更新，只要实际调用仍走旧 Network，缺陷仍然存在。

- 优先按已打包模板的依赖约定与 SDK reference，将小程序 / 落地页网络入口接到已支持这些终态语义的 `createMicroappClient`，保留渠道、登录态、请求头和路径行为。必须核实实际安装 SDK 的能力，不能把版本号更新当作已修复；`createOpenCardClient` 的卡内网络入口不提供 `streamSse`，不能把普通小程序流式接口直接搬进卡内。
- 当前工程暂不能迁移时，仅局部修复旧包装：订阅任务 onError，归一化无参 / 字符串 / 平台对象错误；正常关闭、失败、主动取消共用一次终态判定，先写终态再回调和释放任务；错误后 close 不得触发成功 onComplete，终态后的消息和重复事件必须忽略。close 用包装函数调用原任务方法，保留其调用上下文。
- 检查 Fetch 适配器是否保存原始异常与 HTTP 状态，并缓存监听器注册前发生的终态，供后续订阅交付一次；只在包装层增加 onError 不能修复该时序缺口。
- 业务在成功 onComplete、错误 onError 和取消路径分别清理 loading；支持时使用 SDK 的 onCancel。创建任务前的 Promise rejection 仍需捕获；Promise resolve 只表示获得句柄。不能在 onError 后补调成功 onComplete 来充当 finally，也不能把传输正常 EOF 当作已收到业务成功结果；业务有 done / 结果帧契约时仍须校验。
- 验证正常 close、error-only、error 后 close、重复终态、主动取消、终态后消息及订阅前快速失败；同时回归原 request/upload/download。静态检查和模拟任务不能代替真机中途断流验收，未执行真机验证时如实记录。

### 迁移时接入配套依赖与实际入口

旧工程因本轮需求需要迁移到当前模板的依赖与调用链时，先读取当前已打包 Skill 中对应模板的代码实现，再确定依赖与入口的改动：根工程从 `${SKILL_DIR}/templates/taro/`、OpenCard 从 `${SKILL_DIR}/templates/fragments/opencard/` 读取 `package.json`、scripts、构建/ESLint 配置和网络入口；服务端读取 `${SKILL_DIR}/templates/taro/server/` 或 `${SKILL_DIR}/templates/taro/closed-domain-server/` 中本轮所需实现。依赖保留模板声明的完整值（包括版本范围、精确 beta、npm alias 或 `file:`），不查询或改为 `latest`，不从仓库开发模板或历史对话抄取版本。模板缺失、所需包未声明或配套文件不完整时，先核实并报告阻塞。

接入 `@open-dy/*` 时，按模板示例和 SDK 公开文档确认调用方式。需要确认导出或签名时，只核对对应的 `exports` 或类型声明。用工程的构建、lint 和运行结果验证接入。常规迁移和升级后的业务调用无需阅读依赖包内部源码。

按对应模板核对下列能力，补齐缺失的配套依赖，再切换实际入口；已有兼容依赖与业务实现保留：

| 工程位置 | 依赖能力 | 必须接通的入口 |
| --- | --- | --- |
| 小程序 / 落地页根工程 | `@open-dy/vibecoding-sdk-taro` | 当前模板的 Taro 构建配置及所需运行时入口 |
| `opencard/` | `@open-dy/vibecoding-sdk-opencard` | OpenCard 构建配置与 `createOpenCardClient` 网络入口，确保服务域配置进入构建与运行时 |
| 根工程及 OpenCard 子工程 | `@open-dy/vibecoding-cli` | 按各自模板接入 dev、build、lint、verify、pack 等实际命令，保留必要的自定义步骤；预检/发布使用同级 `microapp-debug-pipeline` 的 CLI precheck 流程，保留 `scripts.verify`，不改成 precheck 造成递归 |
| 相关服务端 | `@open-dy/ai_coding_sdk` | 按 OpenAPI reference 接入接口调用与运行时鉴权上下文 |

表中各包的版本与依赖分组以对应模板的 `package.json` 为准。`@open-dy/opencard-taro` 按配套依赖及安装配置提供，不另行拼装旧 patch。模板声明本地归档时，同步所需归档并按目标工程位置确认相对路径有效；使用 registry 依赖时合并模板配套的 `.npmrc` 配置，保留工程无关设置，不混用不同依赖来源。

**根工程与 `opencard/` 子工程都必须包含 turbo 依赖和各自的 `turbo.json`，两者缺一不可。** 按对应模板的 `package.json` 保留 turbo 依赖版本，并分别引入模板中的 `turbo.json`：根工程配置 `//#build:tt:raw` 任务、输出 `dist-tt/**`，OpenCard 配置 `build:raw` 任务、输出 `dist/**`。任务声明的 env（含 `OPEN_CARD_ID`、云环境与封闭域 service ID）、inputs、outputs 以对应模板为准；两个工程各自持有一份，不共用、不互相替代。旧工程缺少 turbo 依赖或 `turbo.json` 时按模板局部补齐，已有配置则对照模板核对任务定义，避免构建继续读取旧任务或复用迁移前缓存。

**安装完成不等于迁移完成。** 逐项确认实际执行路径已使用本轮接入的依赖，而非仍调用旧 Network 或旧构建脚本。修改前对照旧 Network 的登录、请求头、路径及错误处理，保留业务语义；只有旧入口职责已由新入口承接后才移除旧实现。保留页面和业务代码，不重新初始化工程；无法安全合并或受保护入口无法接入时报告阻塞。随后按下方核对表验证构建标识、卡片请求和打包产物。

**迁移时由 `@open-dy/vibecoding-sdk-opencard` 选择请求通道。** 按当前模板将卡内 Network 接到 `createOpenCardClient`，不要为绕过模拟器或预览报错删除环境判断、强制使用 `callContainer`，或自行重写登录与预览代理逻辑。接入后仍报错时，依据卡片实际请求的运行环境、目标地址和响应定位；区分原始故障与后续修改引入的问题，不以服务端直连成功或本地 `pnpm verify` 通过代替平台卡片入口的请求验收。

### 升级范围清点方法与残留清理

**先清点、后改动，目标态只以当前已打包 Skill 的模板实际文件为准。** 本文件不枚举模板的具体文件名：模板会随版本更新，任何写死的文件清单都可能与模板漂移。迁移前先分别列出模板目录与目标工程的文件清单（排除 `node_modules`、锁文件、构建产物和临时/缓存目录），按相对路径逐项比对，对每个文件给出三态结论后再动手：

- **模板存在、工程缺失**：判断是否为本轮迁移或新增能力所必需；必需的按模板补齐，与本轮无关的不强行添加。
- **工程存在、模板缺失**：先追踪调用方，区分仍在使用的用户自定义文件与职责已被新工具链承接的废弃残留；残留删除，自定义文件保留并在交付说明中记录。
- **两边都存在**：对照模板内容合并差异，保留业务行为，只修改与目标态冲突的部分。

清点至少覆盖以下六类位置。下表「检查位置」同时给出类别名与对应目录/文件路径：根工程表路径相对 `${APP_ROOT}/`，OpenCard 表路径相对 `${APP_ROOT}/opencard/`。表中只规定**检查维度**，不构成文件穷举；每类涉及的具体文件和目录，以清点时模板的实际清单为准，不得凭本文件的举例或记忆跳过、增删文件。

**根工程（对照 `${SKILL_DIR}/templates/taro/`，目标为 `${APP_ROOT}/`）：**

| 检查位置 | 比对维度 |
| --- | --- |
| manifest（根目录 `package.json`） | `scripts` 中每个命令是否都经模板声明的 CLI 或脚本入口执行；`dependencies`、`devDependencies` 与 `pnpm` 各字段（`overrides`、`patchedDependencies`、`packageExtensions` 等）与模板的差异；模板未声明的 `file:` 本地归档依赖和 override 条目，特别是指向旧 Taro 补丁的条目；模板自身声明的构建兼容条目保留。 |
| 脚本目录（`scripts/`） | 以模板对应目录的实际文件为基准逐个比对；工程中多出的自实现脚本，追踪其调用方与职责，确认已由 CLI 承接、调用方全部切换后才删除；模板缺失而工程需要的脚本按模板方式改造，不保留旧实现风格。 |
| 配置目录（`config/`） | 路由类配置的结构与服务域取值是否与模板一致；构建类配置是否使用 SDK 提供的配置工厂；替换自写 `defineConfig`、硬编码通道或域名的旧配置。 |
| 本地归档目录（`patches/`） | 实际归档清单、模板声明、manifest 引用三方一致：补齐模板要求的归档，删除无引用的旧归档；不得留下死文件，也不得引用不存在的归档。 |
| 构建与检查配置件（根目录下的各配置文件） | 模板根目录下所有构建、lint、类型检查、包管理和平台项目配置（如 turbo、eslint、babel、postcss、tsconfig、npmrc、workspace、project 配置等）逐项对照，优先使用 SDK 配置工厂，替换自写规则集和旧补丁插件；文件集合以模板实际清单为准。 |
| 运行时入口（`src/`，历史模板中为 `src/network.ts`） | 模板中的网络入口（历史模板中为 `src/network.ts`）是否接到对应 client，业务是否统一从该入口导入、不直接引用 SDK 内部路径；其他入口文件随模板实际清单核对。 |

**OpenCard 子工程（对照 `${SKILL_DIR}/templates/fragments/opencard/`，目标为 `${APP_ROOT}/opencard/`）：**

| 检查位置 | 比对维度 |
| --- | --- |
| manifest（`opencard/package.json`） | `scripts` 与模板逐行对齐：CLI bin、子命令和构建编排（含 turbo 调用方式）以模板实际声明为准；依赖与 `pnpm` 字段按模板合并，移除模板未声明的 `file:` 归档依赖；模板没有的 `pnpm` 字段（如历史工程的 `overrides`）整体删除。 |
| 脚本目录（`opencard/scripts/`） | 以模板为准判定该目录的目标态（是否存在、包含哪些文件）；工程中多出的旧自实现脚本，在职责由 CLI 承接、manifest 不再引用后删除。 |
| 配置目录（`opencard/config/`） | 构建配置是否使用模板的 SDK 配置工厂入口；替换自写构建配置、硬编码输出目录和通道逻辑。 |
| 本地归档目录（`opencard/patches/`） | 仅保留模板声明且 manifest 实际引用的归档；删除模板与 manifest 均未引用的旧归档。 |
| 构建与检查配置件（`opencard/` 根下的各配置文件） | 模板中的 turbo、eslint、babel、tsconfig、npmrc、平台项目配置等逐项对照；ESLint 插件、babel preset、tsconfig 继承关系改用模板对应的 SDK 工厂或 SDK 配置，移除模板未声明的旧插件。 |
| 运行时入口（`opencard/src/`，历史模板中为 `src/network.ts`） | 模板中的网络入口（历史模板中为 `src/network.ts`）接到 `createOpenCardClient`；业务不再引用旧 runtime/build 路径或自写网络包装。 |

**历史 Taro 补丁归档的清理方法。** 历史版本的 OpenCard 工程中出现过这样的形态：`dependencies`、`devDependencies` 和 `pnpm.overrides` 以 `file:` 本地归档方式声明大量 `@tarojs/*` 包，并带有 `@tt-tarojs/*` 形式的旧插件；卡内 Taro 运行时后来改为由 `@open-dy/opencard-taro` 这类配套包在内部承接。这是历史形态描述，不代表当前模板的依赖方式——清点时必须先读取模板 manifest 确认 Taro 依赖的真实声明，再决定保留或删除。确认属于废弃形态时，按三个位置同步清理，避免只改一处：

1. manifest：删除对应的 `file:` 声明及 `pnpm.overrides` 等字段条目；
2. 本地归档目录：删除对应的旧归档；
3. 配置件：移除 ESLint、babel、tsconfig 中对这些包的引用，改用模板声明的 SDK 工厂或 SDK 配置。

根工程与卡工程的依赖形态可能不同：某一方模板仍直接依赖 registry 版本的 `@tarojs/*` 时，这些属于目标态依赖，不要误删。判定依据永远是对应位置的模板 manifest，而不是本文件的历史描述。

**模板清单之外的用户自定义文件。** 不直接删除：先追踪调用方，确认其职责是否已由 CLI/SDK 承接；已承接且调用方全部切换后才删除，未承接的保留并在交付说明中列出。既不把用户自定义文件当作残留清理，也不保留已无任何引用的死文件。

**升级后残留信号扫描。** 完成清点和变更后，对根工程与 `opencard/` 的 manifest、脚本和目录做一次全文静态扫描。下列模式是历史旧形态的**典型信号**，用于发现疑点，命中后必须回到模板比对确认，而不是仅凭信号直接删除；若模板已改用新的目标态写法，以模板为准：

- manifest 的 scripts 中出现脚本目录自调用（`bash scripts/`、`node scripts/`）、直接执行 SDK 内部路径（`node node_modules/`）、平台特定输出变量（如 `TT_OUTPUT_ROOT`），或绕过 CLI 的裸 `turbo run`；
- manifest 任意字段出现指向旧 Taro 补丁的 `file:` 归档（如 `file:patches/tarojs...`）或 `@tt-tarojs` 形式的旧包；
- 本地归档目录中存在模板与 manifest 均未引用的归档；
- 依赖版本与对应模板 manifest 的声明不一致，或缺少模板要求的归档与 `.npmrc` 配置。

静态扫描通过不替代构建、`verify` 与真机验收。

## 封闭域按实际 API 和工程证据升级

仅本轮需求经当前 OpenAPI 判定命中封闭域能力时，才执行本节的服务检查和按需迁移。未命中时，不因历史工程缺少 `closed-domain-server/` 补建服务或迁移接口。

先读取当前 OpenAPI 原子详情 与 `private-data-intent-routing.md`，由需求对应的真实 API 确定目标能力；配置缺失不代表域状态。再结合既有 Network、卡片路由及服务端实现确认现状。现状无法确认或同一路由在两个域有归属不明的实现时，保持文件不变并说明阻塞；不得默认开放域/封闭域。

**原工程未建立封闭域能力，本轮需要该能力时，必须先完成工程迁移，再在目标服务实现高敏 OpenAPI 调用。** 按 routing reference 检查冲突；无冲突首次开启直接迁移，有冲突时先取得取消确认，已明确确认的不重复提问。即使原工程只有 `server/`、尚无卡片接口，也不能直接在普通服务端新增高敏调用。

确认后按以下顺序局部合并，保留既有 UI、Network 的无关行为和普通业务：

1. **先引入独立封闭域服务，再迁移接口。** 服务源为 `${SKILL_DIR}/templates/taro/closed-domain-server/`，目标固定为 `${APP_ROOT}/closed-domain-server/`，与原 `server/` 同级；不要写成 `close-domain-server/` 或原服务的子目录。
   - 目标目录不存在：允许将当前已打包 Skill 中的这一个服务模板完整引入新目录。这属于新增必需工程能力，不是覆盖旧工程；禁止复制整个 `templates/taro/` 或重跑 `init.sh`，也不能把原 `server/` 整体搬走。
   - 目标目录已存在：先核对用户改动，再逐项合并缺失内容；至少检查 `package.json`、Nest/TypeScript 配置、`src/main.ts`、`src/app.module.ts`、健康接口、鉴权上下文及所需 `src/lib/`、构建所用 `scripts/`、`Dockerfile` 和 `run.sh`。保留已有实现，不用模板整目录覆盖。
   - `install-opencard.sh --service-domain closed` 只向已存在的服务安装/迁移 CardData 和路由；它会检查服务的 `package.json` 与 `src/app.module.ts`，不会补齐服务骨架。缺目录时不能直接依赖该脚本，`--force` / `--reuse` 也不能解决此缺失。需要 OpenCard 时按兼容检查补齐卡片工程；模板仅有健康接口，不代表业务已迁入，继续完成下面各步。
2. **接入工程生命周期。** 按下方“工程入口与设施核对表”接入依赖安装、开发启动、类型/质量检查、构建和 pack。`closed-domain-server` 纳入根 workspace；当前模板的 `opencard/` 独立安装，不为迁移强行改变其 workspace 边界。检查入口确实执行，不以“目录不存在则跳过”的成功日志放行。依赖按当前环境约定加入，锁文件交给 pnpm。最小改动限制的是无关业务和整文件覆盖，不是省略必要的服务骨架或编排接入；旧工程单服务、补装脚本不适用都不是把高敏调用留在原服务的理由。若受保护的启动/校验链路或平台能力无法接入目标服务，停止新增高敏功能并报告具体迁移阻塞，不改受保护脚本、不降低校验、不以“结构限制”包装为完成。
3. **统一接口归属与请求链路。** 整张卡的 CardData 模块、正式卡片路由及依赖实现统一在 `closed-domain-server/` 注册；移除原 `server/` 对应注册、路由和高敏调用，保留无关普通业务。卡内使用 OpenCard client 和运行时鉴权上下文访问目标服务；普通宿主不得代理高敏请求。旧工程仍使用自有 Network 时，优先按当前模板接入 `@open-dy/vibecoding-sdk-opencard` 的 `createOpenCardClient` 与配套构建入口，保留既有业务请求行为。SDK 根据构建注入的 `IS_CARD_CLOSED_DOMAIN` 决定是否追加 `X-Closed-Domain: 1` 和 `x-tt-close-domain: closed_domain`，无需在业务中重写请求头注入；仅安装依赖不会替换旧 Network 或接通构建配置。落地页需要这些结果时，由同一 OpenCard 内请求、处理和展示，宿主用 `MiniappOpenCard` 承载。
4. **同步配置并构建。** 局部补齐 `config/card-routing.json`，将 `cardData.serviceDomain` 设为 `closed`，`cardData.routes` 与真实注册接口一致；确认实际 OpenCard 构建入口会读取该路由配置，再重新构建并读取 `opencard/dist/app.json` 的 `isClosedDomain === true`，不手工修改派生标识。标识缺失或与目标服务域不符时，视为构建接入未完成；不得假定平台发布时会自动补齐，须先查明并补齐配置到产物的实际链路，无法接入则报告迁移阻塞。
5. **核实运行与交付。** 检查两服务按实际配置启动、各自健康接口可达（模板默认普通服务 `3000/v1/ping`、封闭域服务 `3001/v1/ping`；有端口覆盖时使用实际值），并运行相关检查、`pnpm verify` 和 pack。必须看到独立服务的启动与构建记录；目录存在、仅普通服务健康或跳过封闭域服务的成功日志均不算完成。核对 `/tmp/microapp_artifacts/`（或实际配置的输出目录）包含 `closed-domain-server.zip`、`closed-domain-Dockerfile`、`closed-domain-run.sh`，且服务 ZIP 内包含迁移后的实现。健康检查或服务端直连接口成功不能替代卡片实际请求验收；须从卡片入口确认请求到达目标服务并取得预期业务响应。凭证或环境阻塞须单独报告，不能以兜底数据冒充通过。

**仅在原 `server/` 增加 OpenAPI 调用、仅加 SDK/请求头、仅改 `serviceDomain` / `isClosedDomain`，都不是完成迁移。** 配置、模块注册、请求目标、实际服务运行和打包产物必须一致；任一缺失先修复，不宣称已迁移。

## 历史项目的内嵌卡预览兼容检查

仅本轮命中封闭域能力，且需要在宿主落地页内嵌 OpenCard 展示卡内结果时，才执行本节的预览兼容检查。仅升级 preview runner、入口函数同名或启动进程成功，都不能证明已接入内嵌卡能力。仅 Feed 卡使用封闭域能力、宿主不承载卡片时，不因此添加内嵌组件或关联参数。

1. **确认调用方与运行时能力。** 沿实际启动入口找到 `startRspuckPreview` 调用及 runner 加载来源，检查调用方和实际加载的 runner 均支持 `associatedCardAppIds`、`openCardPreviewUrl`。旧 `@open-dy/vibecoding-cli` / 自有启动器未传参数时，单独更新 runner 不会自动补齐；按当前 Skill 和目标环境的发布约定更新调用方，或在允许修改的自有入口局部适配，保留原启动行为。沙箱内置 runner 由平台提供，不擅自在项目安装替代包；平台运行时缺少能力时报告具体阻塞，不宣称已完成。
2. **核对参数来源。** 当前 `@open-dy/vibecoding-cli` 在宿主预览时，从非空 `OPEN_CARD_ID` 生成 `associatedCardAppIds`，并在存在 `opencard/package.json` 时，按实际卡服务端口、会话路径生成 `openCardPreviewUrl`。确认旧工程实际执行该 `@open-dy/vibecoding-cli` 且配置已传入；不能以“已经安装 `@open-dy/vibecoding-cli`”代替调用链核验。自有调用方必须使用同一真实卡 ID 和已启动卡服务的地址，不猜 ID、不硬编码会话路径，也不把这两个参数当作封闭域开关。
3. **单独核对服务域路由。** 封闭域配置仍按 `card-routing.json`、构建后的 `isClosedDomain` 和实际请求链路核验。确认需要经过预览代理的封闭域请求保留运行时的 `x-closed-domain` 标记并到达正确服务；不能通过给所有请求强加该请求头、让普通宿主代调高敏接口或手改构建产物来替代迁移。
4. **从宿主入口验收。** 核对预览 URL 的 `card_appids` 包含实际关联卡，宿主中同一卡片的页面和资源可加载，修改卡代码后内嵌卡能热更新，卡接口到达目标服务，同时普通宿主预览和无关业务仍正常。只打开独立卡页面或只检查端口存活不能替代该验收；环境阻塞或未执行的项目如实记录。

## 工程入口与设施核对表

仅在本轮需要迁移时检查这些入口。对照当前已打包 Skill 的 `templates/taro/` 与 `templates/fragments/opencard/`，追踪实际调用关系；保留已满足要求的实现，只合并缺失能力，不整份替换脚本或配置。

| 检查项 | 迁移要求 |
| --- | --- |
| 依赖与安装边界 | 局部更新根及相关子工程 `package.json`、根 `pnpm-workspace.yaml`；服务的 package name 与脚本 filter 一致。OpenCard 按其独立项目安装。两个 `package.json` 的 `scripts` 必须与模板逐行对齐（CLI 命令、bin 名称和构建编排一致），`dependencies`、`devDependencies`、`pnpm` 字段同步合并，并删除模板未声明的 `file:` 归档依赖与 `pnpm.overrides` 残留。采用当前 `@open-dy/vibecoding-sdk-taro`、`@open-dy/vibecoding-sdk-opencard` 与 `@open-dy/vibecoding-cli` 时，同步当前环境需要的 `.npmrc` 配置及 `file:` 依赖归档，`patches/` 清单与 manifest 引用一致，不能只复制 manifest 留下无效路径或无引用归档；锁文件交给 pnpm 更新和冻结安装校验。 |
| 启动与预览 | 追踪根 `dev` → `scripts/dev_run.sh` → 实际启动器，确认普通服务、封闭域服务及必要 OpenCard 都启动。核对端口、预览代理目标和服务域选择；只增加 `dev:closed-domain-server` 而根启动未调用它不算接入。 |
| 构建与配置 | 追踪根 `build`、`build:pack` 及其脚本/`@open-dy/vibecoding-cli`，确认本次构建覆盖独立服务和 OpenCard；同时核对相关 tsconfig、Nest 配置，以及根工程与 OpenCard 各自的 `turbo.json`（任务定义、env、inputs、outputs 与模板一致）和 `package.json` 中声明的 turbo 依赖，不得只在一个工程安装或共用一份配置，避免复用迁移前产物。路由配置必须进入实际 OpenCard 构建，最终核对 `isClosedDomain`；配置文件存在不代表旧构建脚本会读取它。 |
| pack 与部署文件 | 检查实际发布调用的 `scripts/pack.sh` 及后续入口，确认消费本次生成的两服务产物、保留主应用/卡片包和路由配置，并输出上文要求的独立服务 ZIP、Dockerfile、run.sh。ZIP 内实现和启动路径必须匹配；旧 pack 只输出 `server.zip` 时，新增目录或安装 `@open-dy/vibecoding-cli` 不会自动补齐发布流程。 |
| 运行配置 | 按当前 reference 核对 `OPEN_CARD_ID`、目标环境与封闭域 service ID 的注入，以及开发/审核场景实际使用的配置。保留平台已有注入方式，不猜 ID，不通过改 SDK 代理或业务层硬编码标识绕过缺失配置。 |
| 质量入口 | 核对现有 `lint`、类型检查、路由检查和 `verify` 真正覆盖新增服务与卡片；保留原检查，不缩减范围来通过迁移。分别记录启动、构建、健康检查与 pack 结果，未执行或跳过不能报通过。 |

**特别检查根 `build:pack` 的兼容分支。** 当前 `@open-dy/vibecoding-cli` 在根 `package.json` 存在 `build:pack` 时优先执行该 hook，不走默认的全项目构建编排，也保留旧 hook 自行生成 OpenCard 包的职责。因此把打包入口接到 CLI 后，仍要沿 manifest 中 `build:pack` 的实际命令找到对应 hook 脚本，检查它是否构建新服务并正确生成卡片包（具体脚本路径以工程实际声明为准，不假定固定文件名）。需要调整时先保留用户自定义构建动作，再在允许修改的入口补齐；只有确认原动作已由新入口承接，才能移除旧 hook。这里指根工程的 hook，不是要求删除 `opencard/package.json` 的 `build:pack`。受保护入口无法支持迁移时按上文报告阻塞，不改保护脚本或校验规则来放行。

## Feed 到落地页状态交接验证

续改工程已确认封闭域，且需求明确要求在落地页内嵌卡中保留并恢复用户在 Feed 中已作出的选择状态时，先按上文核对实际封闭域接入、SDK 依赖和完整 pack 链，再按 [状态共享与落地页交接](../opencard/state-sync.md) 实现与验证。原生快照读取不消费，SDK 落地页交接才是一次性消费；两侧使用同一 `OPEN_CARD_ID`，宿主不转运状态。

分别记录 PCSDK 模拟器与真机结果，未执行的环境列为待验证；模拟器成功不证明开放域真机支持。目标环境不共享时报告阻塞，不更换数据通道绕过。

## 验证与交付

验证范围只覆盖本轮实际变化：涉及迁移时先完成「升级范围清点方法与残留清理」的清点比对和残留信号静态扫描，再做后续验证；依赖改动运行冻结安装校验；封闭域改动运行相关类型/构建/verify，并核对路由与产物；状态交接必须另有同设备、同卡 ID 的真实链路结果。分别报告已验证项与未验证项，不把静态检查表述成真机结论。保留用户已有 diff，不自动部署、发布或改写已存在的工程。

迁移交付时简短列出以下结果，不向用户复述整份技术检查表：

- **已接入**：说明新增服务及调整的依赖、启动、构建、pack 入口；若保留旧 `build:pack`，说明它如何覆盖新服务，已有能力无需改动的也注明。同步说明删除的旧脚本、废弃归档与配置文件，以及保留的用户自定义文件及理由。
- **已验证**：列出实际执行的命令、结果和产物位置；独立服务 ZIP 必须包含本次迁移后的代码。代码已改、检查通过、业务联调成功分开表述，不根据旧产物或普通服务成功推断整体完成。
- **未完成**：明确未执行、失败或受环境阻塞的环节，以及继续所需条件；缺少必要启动、构建或交付证据时，说明迁移尚未验收完成，不写“全部完成”。

## 数据库启动升级

本轮涉及数据库启动、迁库、seed 或导入时，读取 `${SKILL_DIR}/references/common/database-initialization.md`，并按 `${SKILL_DIR}/references/common/database-preflight.md` 使用项目数据库只读查询工具预检。已有工程先核对自定义启动器和迁库 hook；仅合并本轮需要的 `server/scripts/{start-server.js,mysql-init-state.js,mysql-target.js,mysql-environment.js,sql-statements.js,init-mysql-db.js}`、`server/src/lib/database-initialization.ts`、`server/src/lib/db.ts` 的连接配置与 server 启动命令。保留根同步 `init-mysql-db` 入口；从受管 dev 子进程强制迁库时使用 `node server/scripts/init-mysql-db.js --wait`。相关数据库 repository 加入按 SQL 文件的就绪守卫，保留用户业务和历史迁移。模板已初始化 worker 的生产/开发启动都不等待 SQL；不能只改生产 `run.sh` 而遗漏受管 dev 的预检兼容分支。保留同步 verify 的迁库验收与失败退出码，按该 reference 验收服务、接口和 worker 回收。
