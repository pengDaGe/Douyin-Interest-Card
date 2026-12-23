# 公共全栈生成规范

页面技术栈由上游绑定的页面 Skill 维护。共享业务、网络、服务端和校验按本文执行。


本 reference 承接兴趣卡落地页与兴趣卡共享的前端、服务端、工具调用、UI/UX 和校验约束。进入任何具体场景后，先读取对应场景 reference，再读取本文件。目标根目录、源码目录、端口和命令以场景 reference 为准。

## 读取顺序

1. 读取根 `SKILL.md`，解析 `SKILL_DIR`。
2. 根据 query 读取场景 reference：兴趣卡落地页 → `${SKILL_DIR}/references/microapp/microapp.md`；**兴趣卡 → 必须** `${SKILL_DIR}/references/opencard/opencard.md`。
3. 读取本文件，套用公共约束。
4. 如命中 Canvas 等专项场景，再读取对应场景 reference。**CardDataModel** 仅兴趣卡读取 `card-data-model.md`。

## 变量约定

场景 reference 会给出以下路径。实现时先确认真实文件，不要靠记忆硬写：

| 变量 | 含义 |
| --- | --- |
| `APP_ROOT` | 当前项目工作区根目录 |
| `FRONTEND_SRC` | 当前业务前端源码目录，如 `src/` 或兴趣卡子应用源码目录 |
| `SERVER_ROOT` | 当前接口所属的 NestJS 服务端目录：卡片按 `cardData.serviceDomain` 选 `server/` 或 `closed-domain-server/`；普通 Taro 宿主接口始终在 `server/` |
| `RUNTIME_URL` | 当前前端运行时检查 URL |

本文中的 `src/`、`app.config.ts`、`server/` 等路径是逻辑名；实际路径必须替换为场景 reference 指定的 `FRONTEND_SRC` / `SERVER_ROOT`。

## 工具调用策略

- 若工具 B 的参数不依赖工具 A 的返回结果，需在同一轮操作中并行发起调用。
- 查找文件和文本优先使用 `rg` / `rg --files`。 搜索指定文件或目录，无匹配时直接结束；不要把可能为空的搜索结果通过命令替换传给 `grep` 等读取工具，缺少文件参数会转为等待标准输入。
- `read_file` 的 `Offset` 从 0 开始计数：读取文件头必须使用 **`Offset: 0`**，`Offset: 1` 会跳过首行。修改已有文件前确认读取范围包含首行，不能把局部读取当完整文件覆盖。
- 只在确有必要时新增依赖；优先使用模板已有依赖、Taro 能力和项目内封装。

### 沙箱命令执行

- exec 的说明写在工具描述中，不在 `command` 前后拼接 `#` 注释。沙箱执行层可能重组命令行，注释会吞掉解释器调用，导致后面的 Python 源码被当作 Shell 执行；不能靠把换行全部替换为 `;` 修复。
- 多行或引号复杂的诊断代码先用文件写入工具保存为临时脚本，再用单行 `python3 <脚本路径>`、`node <脚本路径>` 或 `bash <脚本路径>` 执行。保留文件中的换行、注释和引号，不把完整脚本嵌入 `python3 -c` / `node -e` 或 exec heredoc。临时文件遵守项目路径约定，不写入业务源码。
- 不裸执行 Python 的 `import`，不使用 Linux `import` 命令截图；截图使用已有平台浏览器工具。误启动 ImageMagick `import` 可能等待窗口选择、占用 X11，进而使 Chromium 的 CDP 无响应。
- 核对退出码和预期输出。出现 `import-im6.q16`、`import: unable to open X server`、Python 语句被 Shell 报语法错，或退出码 0 却缺少预期输出时，保留命令及终端回显，停止重发原命令，改用脚本文件方式。若 CDP 已无响应，遵守下文浏览器验收停止条件，报告执行层疑点，不凭超时认定业务故障或杀掉共享浏览器。

## 依赖更新

- `@open-dy/vibecoding-cli`、`@open-dy/vibecoding-sdk-taro`、`@open-dy/vibecoding-sdk-opencard` 及 `@open-dy/opencard-taro` 的升级依据是**当前 Skill 的模板代码和依赖声明**。除用户明确指定其他版本目标外，不通过 `npm view`、`pnpm info`、registry dist-tag 或搜索查询最新版本，不使用 `@latest`、`update --latest` 决定升级目标。
- 已有工程续改或执行升级前，先读取 `${SKILL_DIR}/templates/taro/` 和 `${SKILL_DIR}/templates/fragments/opencard/` 中相关的 `package.json`、scripts、构建/ESLint 配置及网络入口，再与现有工程比较。按本轮所需能力确定依赖及入口差异；已满足要求时沿用现有实现，不因开始新一轮续改就全量更新依赖。`@open-dy/vibecoding-cli` 仅在实际调用其命令的工程接入，`@open-dy/vibecoding-sdk-taro`、`@open-dy/vibecoding-sdk-opencard` 仅在对应业务端使用；`@open-dy/opencard-taro` 按模板接入，不单独追新。
- 依赖目标逐项取自对应模板的完整声明，保留版本范围、精确 beta、npm alias 或 `file:` 来源及依赖分组，不自行改成正式版或另选版本。已有工程的 npm 别名保留依赖键，真实包名与目标声明对齐；用户明确指定的版本约定优先。模板范围的正常解析交给 pnpm，不先查远端版本再回写依赖范围；`sdk-docs/versions.json` 仅用于文档与实际安装包的核对，不替代模板选择升级版本。
- 确需更新时先停止本工程现有开发服务，按模板局部合并所需依赖、命令和配置，保留业务代码及必要自定义步骤。`file:` 依赖须同步模板配套归档及其传递依赖，确认相对路径有效；registry 依赖合并模板配套 `.npmrc`，保留无关设置。模板、归档或必要入口缺失时报告具体缺口，不改装远端最新包补位。旧工程的详细合并边界见 `legacy-project-compatibility.md`。
- 用 pnpm 按工程实际安装边界更新依赖及锁文件，独立 OpenCard 工程保留 `--ignore-workspace`。模板范围未变但本轮确需刷新已使用的 `@open-dy/vibecoding-sdk-taro` 或 `@open-dy/vibecoding-sdk-opencard` 时，执行 `pnpm --dir "${APP_ROOT}" update --no-save "<实际依赖键>@<模板完整声明>"`；npm 别名保留 `npm:<实际包名>@<模板声明>`。不运行无参数的全量 update，不手改或删除锁文件。检查安装结果和实际包版本，不能仅凭 manifest 已修改认定升级完成。
- 更新后核对实际执行入口已接入上述依赖，再按场景重启、构建和执行 verify / pack；依赖或入口变化后旧产物失效。同一次验收和打包使用这次安装生成的锁文件，不在 pack 前再次升级。安装失败或模板所配版本缺少所需能力时说明具体不匹配，不自行查询更新版本继续，也不使用旧产物宣称升级完成。

## SDK 文档查阅

- Taro 图标库 `@open-dy/lucide-taro` 的用法、属性、Provider 和 TabBar PNG 工具从 `${SKILL_DIR}/sdk-docs/taro/llms.txt` 中「Companion libraries」入口查阅。图标包是独立依赖，业务从该包导入；图标名未在文档中明确时，按其 `types` 入口核对实际公开导出。OpenCard 不使用该图标库。
- SDK 导入按以下流程定位；其他第三方导入、图标名、组件导出、Hook 或工具函数，先搜索现有用法、读取类型声明或导出列表，确认后再写代码。
- 类型声明中存在某个名称不等于包已导出它；须核对实际 `export` 列表，不能照搬同类 React 包的类型导出。图标映射可使用已导出组件的 `typeof`，无需导入内部类型。若 lint 或运行时报导入错误，先核验导出，不修改依赖包或校验规则绕过。

1. 从当前业务所在工程的 `package.json` 确认目标 SDK 的依赖键（含 npm 别名），读取该工程 `node_modules/<依赖键>/package.json`，确认实际版本和 `exports` / `types`。pnpm 包目录是链接时，用 `realpath` 取得实际包位置；依赖尚未就绪时限时等待并检查已有安装流程的结果。业务 import 使用工程依赖键：`alias: npm:real@version` 对应 `alias/subpath`，不是包 `name` 的 `real/subpath`。两端分别查各自 SDK，不用另一端或仓库源码代替；SDK 文档索引及详细页面直接读取 `${SKILL_DIR}/sdk-docs/` 内的文件，不通过 `node_modules` 定位文档，也不要求调用 `@open-dy/vibecoding-cli`。
2. 读取 `${SKILL_DIR}/sdk-docs/versions.json`，核对对应依赖键的包名、版本和目标端；普通小程序、兴趣卡落地页从 `${SKILL_DIR}/sdk-docs/taro/llms.txt` 查阅，OpenCard 从 `${SKILL_DIR}/sdk-docs/opencard/llms.txt` 查阅，沿链接只读本轮所需 API，必要时再查同目录的 `sdk-api.md` / `sdk-api.json`。文档随 Skill 构建刷新；SDK 升级后版本不一致时，以实际安装包的 `exports` / `types` 核对所需 API，不把旧文档当新版契约。**公开 import 子路径不是磁盘目录**：以实际包位置及 `exports` 映射为准；类型沿对应 `types` 入口读取。
3. 文档足以确认公开导入、所需参数、返回值和示例后，立即实现并运行场景规定的校验。只有所需信息缺失时才补查对应入口的 `exports` / 类型；只有仍有缺口或实际错误指向内部实现时，才沿 API 页的源码路径读取安装包内对应的 `src/` 文件；运行入口仍按 `exports` 解析。不例行检查整个 UI 库或代理源码。内部声明不等于公开导出。
4. 空输出不代表文件不存在。查询失败时保留错误与退出状态，不用 `2>/dev/null`、`| head` 的成功状态掩盖路径错误；先区分依赖未就绪、入口不存在和符号链接。优先按依赖键及 `realpath` 定位实际包；确需查找时仅限该包。依赖缺失时检查工程安装结果；Skill 索引缺失时核对 `sdk-docs/` 是否完整交付，确实缺文档才按实际包的 `exports` / `types` 回退。仍无法确认时报告具体缺口，不连续猜目录、不为读文档重建 SDK、不编造调用方式。
5. 在当前任务中保留已确认的「目标端、依赖键/版本、包位置、公开入口与签名」并复用，不反复读取相同内容。仅在依赖/目标端变化、所需字段未覆盖或出现新的相关错误时补查。`sdk-api.json` 按目标 API 提取，不整份载入上下文；检索限于本轮所用入口，不递归扫描整个 `node_modules`。

## 执行环境

- 具体 `dev` / `build` / `lint` / runtime check 命令以场景 reference 为准。
- 页面、路由、TabBar 和 `app.config.ts` 属于场景能力：兴趣卡落地页可按 microapp reference 生成多页面/跳转/TabBar；兴趣卡（opencard）默认没有页面跳转和 TabBar，不要从 common 推导生成。

## 数据来源判定

写码前先完成 `server-requirements.md` 的统一必要性判断；本节提供数据实现约束，不另作独立判断。已确认无需业务服务时，兴趣卡按 `server-artifacts.md` 实施；静态或前端直连分支优先于下文及本文后续“业务数据必须建设 server”的通用要求。专项事实变化时先更新前置结论，保留真实数据与权限语义。

实现任何页面前，按统一结论确定真实执行位置。随包真实内容与前端计算可以承载业务功能；页面有动态数据时，继续核对前端云数据库条件。存在真实服务端职责才建设接口，不因题目、列表或报告等内容类型单独要求后端。

| 类型 | 判定 | 实现方式 |
| --- | --- | --- |
| 真实随包内容 / 前端计算 | 固定内容、题库、选项、计分、日期和本地交互能完整满足需求，无实时或可信服务端职责 | 放在前端常量、JSON 或组件状态；无需额外声明 demo，不伪造实时数据 |
| 动态数据 / 前端直连云数据库 | 卡片或落地页满足 `cloud-database.md` 的直连条件，业务无其他服务端依赖 | 前端通过已核实的 SDK 真实读写，完成集合初始化、权限、生产声明及动态交互验收；不新增转发接口 |
| 其余业务数据 / 生成内容 | 上述分支不能满足的题目、列表、详情、报告、用户态、表单结果或个性化内容等；数据来自平台上下文、LLM、OpenAPI、数据库或外部接口 | 建设 `SERVER_ROOT` 下的真实 server 接口，并完成前后端接口一致性校验 |

- 默认规则：先判断静态实现或前端直连云数据库能否满足需求；其余业务数据走 server。前端直连不是 mock。
- SAR 游戏的数据、资源与校验边界统一见 `${SKILL_DIR}/references/sar/sargame.md`，不由普通业务流程覆盖。
- 数据库：何时开库以编排 prompt 的存库需求判定为准。开通或使用云数据库不自动要求业务 server；无存库需求则无库实现，不写 SQL。
- 关键词只用于辅助识别，不能作为触发 server 的必要条件；不要因为用户没写“接口”“server”“真实数据”就把业务数据写成前端 mock。
- Loading / Empty / Error 只表达状态；mock 仅用于用户明确要求且明确标注的 static/demo 模式，不替代真实接口结果。
- 业务数据禁止只在前端写 mock 数组、硬编码响应、随机模板或伪造异步请求来冒充接口。
- 命中需要服务端的业务数据时，按本文「服务端公共约束」先定义并验收 server 接口，再实现前端请求、状态流、Loading、Empty 和错误恢复；前端直连云数据库按其 SDK 契约验收真实读写和状态流。

## 前端公共约束

### 技术栈

- 框架：Taro 4.x。
- UI：React Functional Components + Hooks。
- 语言：TypeScript。
- 内联 `style` 只允许用于运行时动态值或 Taro 兼容补丁；兴趣卡按其 CSS-only 规则处理。

### Taro 组件与平台 API

- 兴趣卡仍按 `${SKILL_DIR}/references/opencard/components.md` 使用白名单组件（含 Taro `Button`），不包含滚动组件。
- 禁止在 Taro 页面中直接写浏览器 HTML 标签，如 `div`、`span`。
- 调用 `Taro.showToast` 等 `Taro.*` API 时，**Taro 必须用默认导入**；生命周期 Hook 才用具名导入。前端 tsconfig 未开启 `esModuleInterop`，`import { Taro }` 会报 TS2596。

```tsx
import Taro from '@tarojs/taro'
import Taro, { useDidShow } from '@tarojs/taro' // 同时需要 Hook 时
// 禁止：import { Taro } from '@tarojs/taro'
// 禁止：import * as Taro from '@tarojs/taro'
```

- 平台 API 优先使用 `Taro.*`，例如 `Taro.showToast`；页面跳转 API 只在场景 reference 明确支持页面跳转时使用。
- **禁止**在业务代码中为 H5 / Web 编写双端兼容分支（`Taro.getEnv() === WEB`、浏览器 DOM、H5 占位降级等）。业务按抖音端语义实现。
- 禁止直接使用 `tt.*`、`wx.*` 等平台 API；需要抖音扩展能力时用 `ttRuntime?.xxx`（见 microapp reference）或兴趣卡的 `useCardTaro`。

### 路由与页面配置

- 页面文件放在场景 reference 指定的 `FRONTEND_SRC/pages/[pageName]/index.tsx`。
- 普通 microapp 支持页面跳转和 TabBar；新增页面、跳转路径、TabBar 配置和图标生成规则见 `${SKILL_DIR}/references/microapp/microapp.md`。
- 兴趣卡默认没有页面跳转和 TabBar；不要生成 `Taro.navigateTo` / `redirectTo` / `reLaunch` / `switchTab`、`tabBar` 配置或 TabBar 图标。

### 网络请求

- 前端访问服务端接口必须走项目网络收敛层。若当前 `FRONTEND_SRC` 已有 `network.ts`，使用 `Network.request` / `Network.uploadFile` / `Network.downloadFile`。
- 不要直接使用 `Taro.request` / `Taro.uploadFile` / `Taro.downloadFile` 绕过网络层。
- 不要自己另造 Network 文件覆盖模板封装。
- 普通小程序和兴趣卡落地页的 `src/network.ts` 使用 `@open-dy/vibecoding-sdk-taro/runtime` 的 `createMicroappClient`，只调用 `server/` 的普通接口；页面需要封闭域能力时只承载 `MiniappOpenCard`，请求与数据处理留在卡内。
- `opencard/src/network.ts` 使用 `@open-dy/vibecoding-sdk-opencard/runtime/opencard` 的 `createOpenCardClient`。卡内业务统一调用 `Network.request` 等普通方法；SDK 读取构建期注入的卡片服务域配置，处理传输、鉴权和请求头，不由业务代码手写封闭域 Header 或新增请求 Helper。
- 封闭域卡片预览请求失败时，核对卡内 client、服务域配置与实际接收请求的服务日志；不要在普通宿主或 `server/` 添加代理、同路径 preview fallback 或伪造响应来绕过失败。环境不支持时明确报告未验证项，不能把普通服务的成功响应当作封闭域验证通过。
- 请求业务接口使用 `/api/...` 相对路径，让项目配置处理域名拼接。
- 禁止在业务代码中硬编码 `http://localhost:3000`、完整域名或服务端 IP。
- 业务 JSON 可能在 `data` 内或返回 `null`；访问响应字段前先判空，使用可选链与默认值。
```tsx
const body = res?.data as YourShape | null;
if (body?.code === 0) {
  // ...
}
```

### 服务端接口异常与前端体验

适用于普通小程序、兴趣卡落地页和卡内业务请求，包括卡片数据接口；异常处理仍通过项目已有网络层和实际支持的 UI 能力完成。

- **有限等待**：沿用网络层已有的超时能力和平台限制，保证请求等待有上限。请求期间显示加载反馈、防止重复提交；成功、失败或超时后都要结束 Loading、恢复可操作状态，可通过 `try/catch/finally` 或等价状态收口实现，不能让未捕获异常导致白屏或一直转圈。
- **准确判定**：同时处理网络层抛错、超时、非成功 HTTP 状态和响应中的业务失败，HTTP 200 不等于业务成功。判空并校验所需响应结构，不能把失败或异常响应当作成功的空列表、默认数据或“保存成功”。
- **可恢复反馈**：首次加载失败展示简洁错误状态和可用的重试入口；刷新失败时保留当前用户已有的有效内容并提示更新失败；提交失败时保留表单输入，明确告知未确认成功。文案区分请求超时、网络不可用、服务暂不可用及可展示的业务原因，不能只打日志或直接展示堆栈、内部地址等技术信息。
- **受控重试**：优先提供用户主动重试，禁止无限自动重试。鉴权失效、未授权和参数错误按现有登录、授权或修改输入流程恢复；写操作超时可能已在服务端成功，未确认结果或幂等保障前不得盲目自动重放。
- **局部降级**：非关键接口失败只影响对应区域，保留不依赖它的内容与操作；关键数据缺失时展示明确的可恢复状态。已有缓存或本地数据只能按业务允许的语义使用，不能用 mock、假数据或乐观成功掩盖服务端失败。
- **体验验收**：本轮修改的请求须核对超时、断网、HTTP 错误、业务失败和重试成功后的页面行为，确认没有白屏、永久 Loading、输入丢失或错误的成功提示；兴趣卡错误状态与重试入口仍须符合卡内交互和空间限制。环境不支持验证时说明未验证范围，不以正常路径成功代替异常兼容验收。

### 静态资源交付

- 静态资源不得引用任何开发沙盒地址，包括 `aio_server`、`aio_fe`、`open_ai_coding_chat_server` 路径、会话域名、沙盒 IP/域名和 `:8080` 地址。它们绑定开发实例生命周期，实例回收后必然失效，会导致破图以及音频/视频播放超时、无声或黑屏。
- 图片、字体、音频、视频等静态资源只能随前端产物打包，或上传到内部稳定存储（`transfer_file`）/ TOS / 正式 CDN；不得把预览地址、开发代理地址或临时下载地址写入 TS/TSX、CSS、JSON 或服务端返回数据。
- 每处图片、音频、视频使用都必须先区分随包资源、内部稳定存储/TOS 对象和第三方远程链接，并确认远程地址是否带时效或签名参数（如 `x-expires`、`x-signature`、`Expires`、`lk3s` 等）；不得把临时签名 URL 当成永久静态地址写入源码、配置、数据库、长期缓存或 CardData。
- 静态远程图片、音频、视频带时效参数时，必须先经 `transfer_file` 转存到内部稳定存储再引用（`transfer_file` 只接受本地原文件：先落盘到工作区临时目录如 `/workspace/tmp/` 再上传并清理，禁止写入 `src/` 或 `opencard/src/`）；使用 TOS 时长期保存对象 key 等稳定标识，通过项目已有 TOS 取链能力在服务端按需生成或刷新访问 URL，下发前确认剩余有效期覆盖页面展示、卡片分发和缓存窗口。第三方媒体无法确认长期有效时，按业务允许范围转存/持久化到 TOS，或在每次使用前从可信来源刷新，不能原样长期下发。
- 每个 `Image` / 图片组件都必须提供 `onError`，并在失败后切换为随包占位图或无图片占位 UI；只记录日志、Toast 或继续渲染原失败 URL 不算兜底。音频/视频播放（`<Video>`、`createInnerAudioContext` 等）同样必须监听 `onError`，记录含当前 `src` 的错误日志并给出明确失败/重试反馈。若业务支持刷新远程地址，可先请求服务端刷新一次，仍失败再展示占位或失败提示。

#### SDK 构建配置与开发代理（禁止修改）
以下配置由 `@open-dy/vibecoding-sdk-taro/build/taro` 与 `@open-dy/vibecoding-sdk-opencard/build/opencard` 的 config builder 统一推导，Agent **不得**为“去掉重复 `/api`”“缩短 URL”或“修复 404”而复制、替换或修改：

- 模板 `config/index.ts` 中的 SDK builder 调用，以及其中的 `projectRoot`、`viteErrorTargets` 等既有参数
- builder 推导的 `conversationId`、`aioServerPath`、`previewBasePath`、`PROJECT_DOMAIN`、`devServer.proxy` 与 `rewrite`
- 主应用与 `opencard/` 子应用均适用；业务代码只能通过统一网络层声明真实服务端路由，不得在业务侧重建代理前缀。

业务侧只声明**服务端真实路由**：`Network.request({ url: '/api/业务路径' })`（与 NestJS `@Controller('api')` 一致）。域名与网关前缀由全局 `PROJECT_DOMAIN` + 开发预览 devServer proxy 自动拼接，不要在业务代码里手写完整代理路径。

#### 预览完整 URL 语义（含连续 `/api/api/`）

本地/云端预览时，地址栏或 Network 面板里看到的 URL 由「**代理前缀** + **服务端路由**」拼接而成；**路径中出现连续 `.../api/api/...` 是合理且预期的**，不是配置错误，禁止为此改动 SDK 的代理推导。

| 环境 | 代理前缀（devServer 匹配段，非 Nest 路由） | 服务端真实路由（rewrite 后转发到 `localhost:3000`） |
| --- | --- | --- |
| 本地纯开发（无云端 meta） | `/api/` | `/api/{业务路径}`，例如 `/api/new-year/generate` |
| 云端预览（存在 `conversation_id`） | `/api/apps/open_ai_coding_chat_server/aio_server/{conversationId}/api/` | `/api/{业务路径}` |

示例（云端预览，`opencard` 端口常为 `10087`，主应用常为 `10086`）：

```text
http://localhost:10086/api/apps/open_ai_coding_chat_server/aio_server/conv_xxx/api/api/new-year/generate
|←———————————————————— 代理前缀 ————————————————————→||←— 服务端路由 —→|
```

- 代理前缀由 SDK config builder 基于 `conversation_id` 推导出的 `aioServerPath`（末尾固定为 `/api`）提供给网关/devServer 消费。
- `/api/new-year/generate` 才是 NestJS 侧应实现的业务路径；前端仍只写 `url: '/api/new-year/generate'`。
- 验收接口、排查联调问题时，以 **rewrite 后的服务端路由** 为准，不要把代理前缀误当成 Controller 路径，也不要把浏览器里的双 `/api` 当成需要“修复”的 bug。


### SVG、图形与 Canvas

- 页面代码禁止直接写浏览器原生 SVG 标签，如 `<svg>`、`<circle>`、`<path>`、`<defs>`。
- 图标使用项目已适配的图标方案；圆环、进度、装饰形状优先用 `View` + 当前场景的样式策略表达。
- 图形外层容器必须有明确宽高，避免资源渲染失败导致布局塌陷；主应用按所选入口设置尺寸，兴趣卡写入 CSS class。
- 只有复杂动态绘制、游戏循环、碰撞检测、轨迹、粒子、Canvas 坐标换算等场景，才读取 `${SKILL_DIR}/references/common/canvas-2d.md`。

## 图标与组件复用

- 当前 SDK 化 Taro 落地页模板的图标能力由 `@open-dy/lucide-taro` 提供，Taro 业务代码统一从该包导入；OpenCard 不使用该图标包。
- 使用图标前必须搜索可用图标名，不要猜测。
- `@open-dy/lucide-taro` 图标通常渲染为 `Image`，`className` 只作用于外层；颜色/尺寸用 `color`、`size`、`strokeWidth`。
- 图标容器必须固定宽高并居中：`size-* flex items-center justify-center`。禁止只靠 `p-*` 撑开圆形或圆角按钮。

## 导航栏与布局

- 落地页导航栏由模板默认配置，并由 `pnpm lint` 的 `customNavigation/*` 检查；不要改 `navigationStyle`，也不要关掉该规则。
- nav 占位 View 下方的内容容器不要写死 `100vh` / `h-screen` / `min-h-screen`：占位 + 一屏高会把内容推出视口。
- 兴趣卡（`opencard/`）不套用导航栏与 TabBar 根容器规则。

## Taro 布局与组件约束

本 skill **不要求**业务代码做 H5 / Web 双端兼容。**禁止**生成 `Taro.getEnv() === WEB` 分支、浏览器 DOM 分支，或为 Camera/Map/Video 等写 H5 占位降级。

- 垂直排列、独占一行、需要 `margin` 生效的 `Text` 必须加 `block`。Taro `Text` 默认可能内联，连续 `Text` 容易贴在同一行。
- 条件渲染用 `{condition ? <Component /> : null}`，避免 `0`、空字符串或非节点值泄漏到页面。
- 固定比例图片必须用明确宽高的 `View` 包裹；落地页可用 Tailwind 尺寸/圆角/溢出类，兴趣卡将等价样式写入 CSS class。照片/背景需要铺满时用 `mode="aspectFill"` 并隐藏溢出；角色、道具、商品等需完整展示的主体用 `mode="aspectFit"`，按 DESIGN.md 的有效主体边界与相对尺度等比显示，不能统一裁切或拉伸。
- `Image src="@/assets/..."` 或 `src="/assets/..."` 是否被改写取决于模板插件；最稳妥写法始终是 import 资源后传变量。
- 原生 `Input` / `Textarea` 样式放外层 `View`，不要把背景、边框、圆角都压在原生输入组件上。
- `Textarea` 需要填满容器并可滚动时，不要用 `ScrollView` 包裹；外层给固定高度或 `flex-1`，内部用绝对定位或场景样式策略让 `Textarea` 填满。
- UI `Input` + `Button` 横向布局时，flex 放在外层 `View`，Input 自身用 `width: 100%`；不要依赖原生 Input 参与 flex。
- Fixed 布局需要稳定时，用 inline style 显式写 `position: fixed` 与 `display: flex`；兴趣卡只允许此类无法静态化的补丁。

## 落地页对齐与文本布局

仅用于落地页 `src/`；`opencard/` 按 `references/opencard/rendering.md` 执行。

- 需要居中时，由直接容器用 Flex 对齐文字和图标（`flex items-center`，水平居中加 `justify-center`），不只对齐外框。文字明确字号与行高（如 `text-sm leading-5`），独占一行时用 `block`，句内文本保留内联。
- 高度优先由内容和对称 padding 撑开（如 `px-3 py-1`）；固定高度时避免叠加纵向 padding（用 `py-0`）。长文案允许换行撑高，不裁字。
- 对齐异常先检查容器、字号和行高，不用位移补偿，也不修改全局字号或 display 来纠偏。

## 服务端公共约束

本节承接 `microapp` 与兴趣卡共享的服务端接口、数据库、LLM、OpenAPI、接口验收和前后端接口约定规则。已确认存在实际服务端职责时按本节执行；若涉及抖音 OpenAPI、用户授权、用户态 OpenAPI 凭证、`access_token` / `refresh_token`，必须额外读取 `${CAPABILITY_SKILL_DIR}/references/common/openapi/guide.md`。

### 服务端默认策略

仅在 `server-requirements.md` 确认存在实际服务端职责后进入本节。以下只是常见业务内容，不是必须使用服务端的关键词列表；已确认的真实随包内容、前端计算及前端直连云数据库沿用各自实现：

- 页面要展示或生成题目、选项、列表、详情、步骤、报告、总结、教程拆解、卡片运行时内容。
- 页面要提交、保存、刷新、读取历史记录、读取用户态或输出个性化内容。
- 需求依赖数据库、LLM、大模型、OpenAPI、外部 API、文件上传下载、主小程序/兴趣卡共享接口。
- 生成结果、用户输入、授权后拉取的数据、业务配置、收藏/点赞/投票/打卡/排行榜等信息后续仍要展示、查询、聚合或恢复。
- Feed 卡数据、卡片运行时数据、平台 schema 数据、需要从 Header 读取用户身份或委托 token。
- 需要新增或修改 `SERVER_ROOT` 下 Controller / Service / Module / SQL / lib 封装。

先按“数据来源判定”选择真实随包内容、前端直连云数据库或业务服务端。需要服务端时先明确接口路径、方法、入参、响应结构和错误结构，再实现并验收服务端；服务端接口规范稳定后再写前端请求、状态流、Loading、Empty 和错误恢复。不要用前端随机函数、本地数组、模板池或 `setTimeout` 伪造“实时生成”。

在实现数据库操作、LLM、大模型、OpenAPI、外部 API、文件上传下载等动作时，需要编写日志输出，记录请求参数、响应结果、错误信息等。

### 业务结果与异常处理

- 参数不满足业务条件、用户尚未填写资料、查询无匹配结果、重复操作等可预期情况，用正常条件分支返回业务结果，沿用项目已有的状态、业务码和可展示原因；不要用 `throw new Error(...)` 或异常堆栈控制业务流程。
- 真实读取成功但无数据时返回空结果，由前端展示 Empty 或资料待完善状态；缺少身份、未授权、凭证失效或下游调用失败时返回明确的失败结果，由前端展示相应状态。不能把这些情况统一当成系统崩溃，也不能用默认数据伪装成功。
- 服务层应保留成功、空结果和失败的区别；不要 `catch` 所有错误后只返回 `null`，再由调用方抛出“获取失败”之类的通用 Error。调用方按结果分支处理，失败保留原始错误码与请求 LogID，面向用户只展示适合该状态的文案。
- 代码缺陷、无法预期的数据库或网络异常仍可由框架 / SDK 抛出，并在接口边界统一捕获、记录和转换为现有契约的失败响应；不为消除 `throw` 吞掉错误、关闭校验或返回 `success: true`。已有框架和 SDK 的异常机制不必改写。

### 外部数据源初始化 DB

当用户明确给出**飞书文档、飞书表格、飞书 Base、飞书云盘文件、在线 CSV、在线 JSON、公开/私有下载链接、附件文件**等外部数据源，并要求将其中数据**初始化 / 导入 / 回填 / 同步**到数据库时，必须执行以下约束：

- 必须先真实访问数据源，再做解析、字段映射与写库；禁止跳过访问步骤，直接根据需求描述、字段名、截图印象或业务常识编造数据。
- 飞书数据优先通过对应能力读取：飞书文档用 `lark-doc`，飞书电子表格用 `lark-sheets`，飞书 Base 用 `lark-base`，飞书云盘文件用 `lark-drive`；在线文件或 URL 必须先下载/抓取真实内容。不要把“应该能读到的数据”当作“已经读到的数据”。
- 读取失败、权限不足、链接失效、文件不存在、格式损坏或内容为空时，必须立即停止后续落库动作，明确说明阻塞原因，并向用户索取权限、可访问链接、文件副本或格式说明；**不得**自动降级为 mock 数据、示例 seed、占位 SQL 或“先按推测结构写一版”。
- 若用户同时要求“保存到 DB”，交付必须包含完整链路：`数据源访问` → `解析/清洗` → `字段映射` → `写库方案` → `真实写入或可执行 seed`。任一环节未完成时，要明确标记未完成项和阻塞点。
- 除非用户明确要求静态 demo，初始化数据的行数、主键、业务字段值必须以真实读取结果为准；禁止私自补齐缺行、虚构默认记录、扩写示例数据或把空表需求写成带演示数据的初始化脚本。

### 服务端 Todo 要求

涉及服务端多步改动时，如目标环境提供 `write_todos` / TodoList 工具，必须先调用；否则至少在计划中显式覆盖以下事项：

- 数据来源判定与接口约定；先核对静态实现或前端直连分支，再为实际服务端依赖建 server。
- Controller / Service / Module / DTO / `app.module.ts` 注册。
- 数据库（仅已确认存库需求时）：先按编排 prompt 处理开通动作，再写 SQL 与初始化逻辑；无存库需求时不增加该任务。复杂需求以 `pnpm verify` 收尾。
- LLM / OpenAPI/ 抖音AI平台应用环境延迟检查与降级。
- 接口实现 + Python 脚本验收 + 前后端匹配验证，作为同一任务链路。
- 复杂需求：`pnpm verify`（见下文「`pnpm verify` / `pnpm check-runtime-errors`」）。

涉及数据库的 Todo 必须明确：先判定存库需求并处理开通动作，再写不连库的代码，不等待资源就绪；复杂需求以 `pnpm verify` 收尾（自动含迁库尝试）。涉及 LLM 的 Todo 必须明确：环境变量可能延迟注入，不能在 import 阶段让服务崩溃。

### 模块结构

服务端使用 NestJS + TypeScript，正式业务接口必须放在独立业务模块中。

```text
SERVER_ROOT/
├── src/
│   ├── app.module.ts
│   ├── app.controller.ts       # 模板参考入口，不继续堆正式业务接口
│   ├── app.service.ts          # 模板参考实现
│   ├── [module]/
│   │   ├── [module].controller.ts
│   │   ├── [module].service.ts
│   │   └── [module].module.ts
│   └── lib/
│       ├── db.ts

└── sql/
```

关键约束：

- `SERVER_ROOT/src/app.controller.ts` 只保留模板参考接口和示例写法；生成正式业务时不要继续在这里堆叠接口。
- 新增业务至少包含 Controller、Service、Module，并在 `SERVER_ROOT/src/app.module.ts` 的 `imports` 中注册。
- 业务 Controller 必须显式带 `api` 前缀，例如 `@Controller('api')`。
- 抖音云链路兼容要求：业务接口成功响应统一返回 HTTP 200，新增或修改存量接口时均检查；POST 等 NestJS 默认返回 201 的接口必须显式 `@HttpCode(200)`。失败保留既有 HTTP 状态、业务码与失败标识，不得通过全局响应拦截或兜底伪装成功。
- 全栈统一使用 ESM `import` / `export`，不要使用 `require` / `module.exports`。
- DTO 只作为类型使用时，用 `import type`。
- 避免单文件超过 1000 行；复杂业务按 repository/helper/schema 等小文件拆分。

### 用户内容安全检测

- 只要业务流程会接收用户输入文字、富文本、标题、描述、评论、表单内容，或接收用户上传图片，并且这些内容会被保存、发布、展示、发送给 LLM、写入 DB、提交到 OpenAPI / 外部接口或驱动后续业务流程，就必须先做内容安全检测。
- 文本内容优先调用 `${CAPABILITY_SKILL_DIR}/references/common/openapi/guide.md` 中的 `censorText()`，图片内容优先调用 `censorImage()`；不要跳过检测直接进入后续逻辑，也不要只在前端做弱提示后继续提交。
- 同一次提交里若同时包含文本和图片，两类检测都要执行；任一检测未通过或未完成，都必须中断后续流程；明确违规才提示“内容不合规”，接口或图片下载失败应说明“审核未完成”并提供可定位错误与重试提示。图片审核必须遵循 OpenAPI 原子详情 的“图片审核参数与失败处理”：存储用 `tosPath`，审核用可访问的完整 `imageUrl`，不能把对象 key 直接传给 `image`，也不能仅凭 HTTP 200 判断通过。
- 检测未通过时，不得继续执行保存 DB、调用 LLM、生成内容、发布、发送消息、转发到下游服务或发起其他 OpenAPI / 外部接口请求。
- 若需求明确要求更细的违规原因、命中字典、字段级定位或申诉链路，再向用户补充确认产品规则；在未补充前，至少要完成“检测通过才继续、未通过就阻断”的基础闭环。

#### 兴趣卡上传后审核与预览

1. 先上传到当前项目的抖音云并保留本次实际使用的 `tosPath`。上传响应只有成功状态时，继续用这个对象路径取址。卡内从 `useCardTaro` 拿到项目云实例；基础库支持且实例暴露该方法时，调用 `cloud.getTempFileURL({ cloudPaths: [tosPath], success, fail })`。在回调的 `fileLists` 中选取与本次路径对应且成功的条目，使用其完整 HTTPS `url`。联调以运行时结果为准。
2. 上传和保存记录分两个请求。上传成功后再发保存请求。服务端先核对对象属于当前项目和当前用户，再取得与该对象绑定的审核输入。优先使用服务端可信存储链路取址；若接收前端传回的临时 URL，必须校验它来自受信任的存储地址且与已核验对象匹配。调用 `censorImage` 并确认审核通过后，只保存 `tosPath` 和上传时间。若审核服务无法下载临时地址，只有在服务端已验证能读取同一对象、且符合接口编码和大小要求时，才用 `image_data`；否则返回“审核未完成”，保留重试入口。
3. 点击上传记录时，按已授权的对象路径重新取址再预览。签名 URL 和调用凭证不入库、不输出到日志。验收使用同一张真实图片确认上传、临时取址、审核结果和落库；另外核对取址或审核失败时没有保存记录。

业务接口骨架：卡片封闭域接口沿用下例的请求 Header 读取和 Service 透传，将委托令牌写入 `CallOptions.delegateToken`。

```ts
import { Body, Controller, Get, Headers, HttpCode, Post, Query } from '@nestjs/common';

@Controller('api')
export class ExampleController {
  constructor(private readonly exampleService: ExampleService) {}

  @Get('example')
  @HttpCode(200)
  async getExample(@Query('id') id?: string) {
    return this.exampleService.getExample(id);
  }

  @Post('example')
  @HttpCode(200)
  async createExample(
    @Body() body: CreateExampleDto,
    @Headers('x-tt-openid') openId?: string,
    @Headers('x-dy-delegatetoken') delegateToken?: string,
  ) {
    return this.exampleService.createExample(body, { openId, delegateToken });
  }
}
```

### 业务接口单请求工作量

生成或修改服务端业务接口前，读取 [业务接口性能规则](business-api-performance.md)，按完整调用链约束查询范围、重复读取、同步计算、存档写入及事务占用；本轮收尾按实际实现复核。规则适用于查询、排行榜、出题、推荐、出票、扣费、进度和存档等业务接口，不只适用于 `/api/dy_card/data`。共享资源上的影响也需核对；不能仅把重操作移到独立接口就认为成本已消除。Feed 分发接口继续遵守下文更严格的关键路径要求。

### 前后端接口约定

前端请求必须通过项目网络收敛层发起，业务接口使用 `/api/...` 相对路径，不硬编码 `localhost`、完整域名或服务端 IP。

接口设计时逐项写清：

| 项目 | 要求 |
| --- | --- |
| 路径 | 前端 `Network.request({ url })` 与后端 Controller 路由完全一致 |
| 方法 | GET / POST / PUT / DELETE 与后端装饰器一致 |
| 入参 | Query / Path / Body / 文件上传 `name` 的字段名、类型、必填性一致 |
| 出参 | 响应字段名、层级、类型、枚举值、分页结构一致 |
| 错误 | 成功/失败判定字段、错误码、错误信息和前端展示方式一致 |

- 业务数据任务必须包含真实数据链路；前端直连云数据库按对应 SDK 验收，需要服务端时必须包含真实接口，禁止前端 mock 冒充业务结果。
- 后端接口任务必须包含：接口实现、Python 脚本验收、前后端联调匹配验证。
- 前端访问响应字段前必须判空。不同端或封装下业务 JSON 可能在 `data` 内或返回 `null`，不要直接访问深层字段。

### SQL / 命令注入防护

- 前端输入、用户内容、LLM 输出和外部接口返回值可以作为 SQL 的**值参数**使用，但必须先做服务端类型、长度、枚举或范围校验，再通过参数绑定传入；禁止把它们拼接成 SQL 语法。
- SQL 默认复用模板现有 `mysql2/promise` + `execute(sql, params)` 参数化查询。例如：`pool.execute('SELECT * FROM users WHERE name LIKE ?', ['%' + keyword + '%'])`。除非项目里已经存在 Prisma、Drizzle、TypeORM、Kysely、Sequelize 等 ORM / Query Builder，否则不要仅为简单 CRUD 新增 ORM 依赖。
- 若项目已存在 Prisma、Drizzle、TypeORM、Kysely、Sequelize 等 TS ORM / Query Builder，可优先复用其参数绑定能力；禁止使用字符串拼接 raw SQL、`queryRawUnsafe` 一类不安全接口。
- `?` 等参数占位符只能绑定值，不能绑定表名、列名、`ORDER BY` 字段、排序方向或 SQL 操作符。动态标识符必须通过服务端常量白名单映射；无法白名单化时，收窄接口能力，不生成自由拼接 SQL。
- `IN` 查询应根据数组长度生成占位符，并把数组值作为独立参数传入；`LIMIT`、分页大小等数值必须先做整数和范围校验。不得把用户输入直接拼到 `ORDER BY`、`LIMIT`、表名或列名中。
- 部分 MySQL 代理或驱动不支持在预编译语句中绑定 `LIMIT ?` / `OFFSET ?`。对已完成整数和范围校验的服务端数值，优先使用固定 SQL（例如 `LIMIT 1`、`LIMIT 10`）；必须支持动态数量时，只能把校验后的整数作为 SQL 字面量写入，禁止直接拼接原始输入。例如先把 `pageSize` 限制在 `1..50`、把 `page` 限制为非负整数，再将计算出的整数写入 SQL；`openId`、关键词等业务值仍必须通过 `?` 绑定。`pnpm lint` / `pnpm verify` 会拒绝服务端源码中的 `LIMIT ?` 和 `OFFSET ?`。
- 业务接口默认禁止执行系统命令，也不得向前端暴露“执行任意命令 / shell / SQL”的能力。确需调用固定系统二进制时，使用固定可执行文件 + 参数数组 + `shell: false`（如 `spawn` / `execFile`），禁止 `exec`、`execSync`、`spawn(..., { shell: true })`、`sh -c`、`bash -c`、`node -e`、`python -c`。
- 命令参数中的用户可控值必须经过白名单、枚举、路径归一化或数值范围校验；只能作为独立参数传入，禁止拼入文件名通配、重定向、管道、`&&`、`||`、`;` 等 shell 语义。
- 如果需求本质是筛选、排序、导出、批处理或后台任务，优先使用参数化查询、白名单映射或应用内逻辑；不要通过拼 SQL 或拼命令实现。

### CardDataModel（仅兴趣卡 / OpenCard）

**仅当**已命中兴趣卡并读取 `${SKILL_DIR}/references/common/card-data-model.md` 时，前后端接口约定按 **TypeScript 类型驱动 + 统一数据模型渲染 + 读写分离** 执行。

| 项目 | 要求 |
| --- | --- |
| 规范文件 | `opencard/card-data/types.ts` 为 SSOT；同步选定服务域的 `src/card-data/card-data.types.ts`（open → `server/`，closed → `closed-domain-server/`） |
| 读接口 | network 兜底：`ALL /api/dy_card/data`（前端优先 stateData → userInitialData）；响应壳 `{ success, data: string }` |
| 写接口 | mutation 独立路径；**禁止**返回 UI 渲染字段 |
| 多交互态 | `views` 覆盖全部视图的基础渲染字段；实时字段参见 [分发接口与实时取数](card-data-model.md#分发接口与实时取数) |
| 服务端 | `CardDataService.buildCardData()` 成功时返回完整 CardData；空结果与失败保持原语义 |
| 前端 | opencard 使用 `resolveCardData()`（stateData → userInitialData → network）；类型从 `opencard/card-data/types.ts` 导入 |

生成顺序：视图清单 → types.ts → server dy_card/data → opencard 读封装 → mutation → 验收。

`ALL /api/dy_card/data` 是 Feed 分发关键路径，超时会导致卡片不被分发，必须遵守：

- 只执行轻量、可界定上限的读取；优先读取已预计算结果或缓存，数据库查询必须命中索引并使用固定小 `LIMIT`。
- 禁止慢查询、全表扫描、`ORDER BY RAND()`、`COUNT(DISTINCT ...)`、聚合查询、多段串行查询、同步写入和请求内冷启动迁库。
- 数据准备、聚合、迁移、批处理等重操作改为异步任务或独立接口；写操作继续使用 mutation 独立路径，不能塞回该读接口。
- 生成或修改该接口时必须单独审查完整调用链，不能只检查 Controller；Service、Repository 和下游 Helper 均不得绕过以上约束。

### 数据库

本节仅适用于已按编排 prompt 确认的存库需求。有真实业务数据、待办 / 打卡 / 连击交互，或用户选中了助手推荐的玩法，都不能单独作为开库依据；无存库需求时不调用开通工具、不新增 SQL、表结构或数据库 repository。无库实现仍须保留真实交互，不得伪造历史记录或声称已永久保存。

先按 [数据库识别与说明](database-tools.md#数据库识别与说明) 核实当前项目环境与说明口径，再读取环境变量 `DATABASE_TYPE`，它是存储实现的唯一判断依据：

- `cloud_database`：立即读取 `${SKILL_DIR}/references/common/cloud-database.md`，按云数据库流程完成写前只读预检、初始化、collection / 权限 / 索引 / seed 声明和 SDK 调用；下方 MySQL SQL、迁库、连接与 repository 规则全部不适用。
- `mysql`：继续执行下方 MySQL 流程。
- 缺失或其他值：停止数据库实现并报告配置错误，禁止根据 `MYSQL_*`、`DYC_CLOUD_DATABASE_URL`、目录或工具结果猜测类型。

以下均为 `DATABASE_TYPE=mysql` 的 MySQL 专属规则。

本轮涉及数据库接口，以及 agent 编写、修改或执行 DDL / DML、ORM 写入、迁移、seed、导入/回填时，先读取 `${SKILL_DIR}/references/common/database-preflight.md`，按“先发现工具 → DEV/PROD 只读查询 → 根据结果决定代码/SQL → DEV 执行前核对证据”的顺序处理。手动 init、会迁库的 verify、失败修复与重试也先检查预检是否覆盖；可复用本轮仍有效的证据；DEV 开通后暂不可见、首次发布前 PROD 尚未创建按该 reference 的生命周期分支处理，后者不阻塞生成或 DEV 预检通过后的验收；其他未知补查或说明未完成项。再读取 `${SKILL_DIR}/references/common/database-initialization.md`，按真实接口依赖生成异步初始化与就绪守卫。

预检必须实际调用工具并记录环境证据：`APP_ENV` 是当前执行环境，`EnvType` 是本次查询目标，两者不能混用；`ProjectId` 取当前 `APP_KEY`。按表/列、索引和业务键数据逐项核对；只有 DEV 与 PROD 均预检成功且该项都存在并符合目标，才考虑省略重复初始化。任一侧缺失、不符或未知都不能据此跳过，DEV 验收也不能证明 PROD 已初始化。按 `database-preflight.md` 的环境差异表保留基础建表、增量迁移与 seed；禁止将预检快照变成运行时跳过 SQL 的常量。初始化 503 必须穿透最终响应，包括卡片的 HTTP 200 包装，不返回成功 fallback。

数据库初始化与云数据库管理工具的选择、入参和调用顺序统一见 [数据库工具调用](database-tools.md)；工具可用不构成切换数据库类型的依据，存储类型仍以 `DATABASE_TYPE` 为准。

需要首次开通时先调用开通工具，再完成代码开发，不等待资源就绪；“先写不连库代码”不允许跳过需求判定与开通顺序。复杂需求交付时跑 `pnpm verify` 即可（static 并行含 `pnpm init-mysql-db`）。

仅在 verify 失败或本地排查时手动；先按 `database-preflight.md` 核对本轮只读预检，补查失败或部分成功涉及的结构/数据，再决定是否重跑：

```bash
pnpm init-mysql-db
```

数据库约束：

- 数据库连接必须从环境变量读取 `MYSQL_ADDRESS` / `MYSQL_USERNAME` / `MYSQL_PASSWORD`，禁止硬编码地址、用户名或密码。
- 迁库、初始化与服务启动必须使用同一套 `MYSQL_*` 环境变量，避免服务能连库但迁库连不上，或相反。
- 默认库名按模板约定使用 `myapp`；若具体项目已有不同约定，以项目脚本和 `.env` 为准。
- SQL 文件仅放在开放域 `SERVER_ROOT/sql/*.sql`，建议使用数字前缀：`001_*.sql`、`002_*.sql`；封闭域服务不得生成迁库、seed、写库脚本或 `closed-domain-server/sql/`。
- 编写 SQL 文件时，禁止包含注释等影响 SQL 语句执行的内容。
- **目标数据库版本为 MySQL 8.0**，所有 SQL 必须在 MySQL 8.0 上可执行。禁止使用 MariaDB 独有的幂等 DDL 语法——`ALTER TABLE ... ADD COLUMN IF NOT EXISTS`、`DROP COLUMN IF EXISTS`、`ADD INDEX IF NOT EXISTS`、`DROP INDEX IF EXISTS`、`CREATE INDEX IF NOT EXISTS`（MySQL 8.0 一律报 1064 语法错误）；`CREATE DATABASE IF NOT EXISTS`、`CREATE TABLE IF NOT EXISTS` 不受影响，可正常使用。避免使用 8.0 新增保留字（如 `RANK`、`GROUPS`、`SYSTEM`）作为不加反引号的标识符。
- `sql/*.sql` 在每次服务启动后由独立 worker 按依赖顺序异步重放；服务不等待 SQL。显式 `pnpm init-mysql-db` 与 verify 仍同步等待同一迁库入口，行为见 `database-initialization.md`。`scripts/init-mysql-db.js` 内置幂等跳过逻辑：语句命中 1007（库已存在）、1050（表已存在）、1060（列已存在）、1061（索引已存在）、1091（删除目标不存在）、1826（外键重名）时，自动记为 skip 并继续执行；其余错误（如 1062 数据重复、1064 语法错误）照常抛出，不会被掩盖。脚本通过文本协议执行，支持 `USE`、`CREATE DATABASE` 等预处理协议不支持的命令。
- SQL 应尽可能自带幂等性：建库/建表使用 `IF NOT EXISTS`；seed 与初始化 DML 使用 `INSERT IGNORE`、`ON DUPLICATE KEY UPDATE`。MySQL 8.0 在语法上无法幂等的变更（裸 `ALTER TABLE ADD COLUMN`、加/删索引等）依赖上一条脚本跳过逻辑即可；若仍不能保证安全重放（如数据迁移、存在性守卫），可修改 `init-mysql-db.js` 增加针对性判断，或在 `scripts/` 下新增辅助脚本（例如先查 `information_schema` 再决定是否执行），确保各环境重复执行均不报错。
- **`dev` 与 `prod` 是两套相互独立的 MySQL 实例**，同一份 `sql/*.sql` 需要分别在两套环境执行。在 dev 执行成功后，**禁止删除、清空或精简对应的 SQL 文件**——prod 还要由服务启动后的 worker 执行它们；也不要因为 dev 已建表，就跳过为 prod 生成新的迁移文件。
- 表已存在时，新增字段必须新建 SQL 文件并使用 `ALTER TABLE`；禁止直接改历史 `CREATE TABLE` 补字段。
- SQL 禁止 `DROP TABLE`、`DROP DATABASE`、清空业务表等破坏性操作，除非用户明确要求并确认风险。
- 业务代码优先复用 `SERVER_ROOT/src/lib/db.ts` 的 `getConnection()` 和环境变量校验能力；业务 CRUD 代码参考示例表的写法，在独立 `repository` 中通过 `const pool = await getConnection()` 后执行 SQL。除非项目中已存在对应封装，否则不要为新业务修改或新增 `db.ts` 的通用导出（如 `getPool`、`query`、`execute`）。
- 部署环境区分 `dev` 与 `prod`：agent 直连及写操作只允许在 DEV；PROD 预检通过平台项目数据库只读工具显式传 `EnvType=PROD`，不因当前 `APP_ENV=DEV` 而省略；首次发布前实例不存在按 `database-preflight.md` 记录生命周期状态，发布后补验。涉及固定业务数据、预置数据、赛程数据、seed 数据或初始化数据时，不要假设 agent 可直接操作 `prod` 数据库；`prod` 数据注入只能通过服务启动或初始化阶段执行的 SQL / 脚本完成。
- 若任务是“把外部数据源初始化到 DB”，`dev` 环境在完成真实读取、数据库预检和表结构确认后，可以直接通过 SQL 写入开发库；写入内容必须来自已解析的真实数据，不能是 mock。
- `prod` 环境禁止 agent 直连数据库、手工执行在线写库或绕过服务初始化链路灌数；必须把真实读取后的结果沉淀为 `SERVER_ROOT/sql/*.sql` 幂等 seed 文件，或项目既有的初始化脚本，并保证服务启动/初始化阶段可执行。
- 面向 `prod` 的 seed / 初始化脚本必须幂等，优先使用 `INSERT IGNORE`、`ON DUPLICATE KEY UPDATE` 或同等级幂等写法；禁止产出只能执行一次的脆弱脚本。
- 生成 seed 前必须先明确目标表、唯一键/主键、字段映射和去重策略；若这些信息缺失，先补齐 schema 或向用户说明阻塞，不要凭空猜测。
- 在设计数据库时，包括 DDL、DML 等操作，需遵守 `${SKILL_DIR}/references/common/database_specification.md` 中的有关说明。

数据库初始化流程（verify 之外的手动迁库，或 verify 失败后的修复；执行前先完成上文的只读预检与结果决策）：

```bash
pnpm init-mysql-db
```

如果接口验收提示**缺库或缺表**（SQL / 迁库脚本问题），先通过项目数据库只读工具核实相关环境和对象、检查是否部分执行成功，再根据证据修复 SQL 或重试 `pnpm init-mysql-db`，最后重跑验收；工具失败/不可用不能作为直接补库的依据。检查失败时，不要做依赖 DB 的接口验收；可以继续处理不依赖数据库的代码。

**数据库资源未就绪：** 若缺少 `MYSQL_*`，先读系统提示词 `{{HasCalledDatabaseInitTool}}`。未调用开通工具且无存库需求时按无库实现继续，**不要**因缺 `MYSQL_*` 停任务；需要库且尚未开通时先调开通工具，再按 `database-preflight.md` 实际查询并记录 DEV/PROD 预检状态。未知状态不能当作缺表来生成补库 SQL，可继续不依赖这些事实的代码；**不要自己重启 `pnpm dev`**。后台 worker 会等待 `HAS_CALLED_DATABASE_INIT_TOOL` / `MYSQL_*` 就绪后初始化；启动器与依赖守卫负责服务生命周期，SQL 不阻塞前后端启动。若出现 `RESOURCE_INIT_ERROR_CODE` / `DATABASE_INIT_ERROR_CODE` 或预览「AI 修复」，读取 `microapp-debug-pipeline` skill：平台开通失败按错误码用产品文案回复用户，不要改代码绕过；其它失败再按该 skill 修复。禁止硬编码连接串。

涉及外部数据源初始化 DB 时，补充执行顺序如下：

1. 真实读取源数据并确认记录数/关键字段。
2. 完成字段映射、去重策略和目标表确认。
3. `dev`：执行数据库预检后，允许直接写开发库并做真实查询校验。
4. `prod`：只生成并校验幂等 seed / 初始化 SQL，不执行直连写库。
5. 在交付总结中说明数据来源、读取结果、落库方式（dev 直写 / prod seed）与未完成项。

### AI 调用路由

AI 调用约束：

- 若用户 query 里想要调用 AI 功能，但没有详细指明调用方式、接口形态、平台或接入方案，默认优先调用 `ai-platform-llm-skill` 生成 AI 平台底层模型调用代码。
- `ai-platform-llm-skill` 负责生成式模型调用相关的模型选择、鉴权、流式/非流式接口、图片生成、视频生成与任务查询等接入代码；`microapp-generate-skill` 只负责把 AI 能力接入到小程序业务结构、页面、服务端模块和交互链路中。
- 若用户已经明确指定沿用项目内现有 AI 封装，可以按项目现状做局部适配；

- 需要调用抖音 OpenAPI 时走 `@open-dy/ai_coding_sdk/openapi`，禁止再生成 `SERVER_ROOT/src/lib/openapi.ts`。


### OpenAPI / 外部接口调用

OpenAPI 说明已拆分到 `${CAPABILITY_SKILL_DIR}/references/common/openapi/guide.md`。只要准备调用、建议调用或生成会调用抖音 OpenAPI 的服务端逻辑，必须先读取该文件，并遵循其中的 SDK 导入方式、能力清单、入参要点和已知限制。

关键约束：

- 当前模板通过 `@open-dy/ai_coding_sdk/openapi` 使用抖音 OpenAPI，禁止再生成或推荐项目内 `SERVER_ROOT/src/lib/openapi.ts`。
- 不需要用户授权的 OpenAPI 直接信任平台提供的 token；DEV 或封闭域按原子详情通过 SDK 原样透传，云调用环境由平台调用链处理。token 的生成和刷新由平台负责，不生成业务侧 `client_token` 换取、缓存、有效期判断或刷新逻辑；缺失或鉴权失败时检查平台注入与透传链路并保留实际错误。
- 卡片先检查原子索引的 `constraints.supported`；为 `false` 时不生成调用。已支持的封闭域接口从入口请求读取 `x-dy-delegatetoken`，通过 `CallOptions.delegateToken` 传入 SDK。其他场景按对应原子详情传入凭证；需要委托凭证时才读取 `x-dy-delegatetoken` 并通过 `CallOptions.delegateToken` 传入。日志通过 `CallOptions.logid` 传入。
- 失败时保留业务失败状态、错误码与可展示原因，前端展示并可重试；聚合接口不得把下游失败重新包装为成功。成功但无数据时展示 Empty，不补静态条目或伪造统计。




### 接口验收

- 凡是新增、修改或被前端依赖的服务端接口，交付前必须逐一执行真实调用测试，确认接口可以正常返回数据；禁止只通过 TypeScript 编译、Controller 注册或前端代码推断接口可用。
- 接口验收必须覆盖本次实现涉及的所有 HTTP 方法与路径，包括页面查询接口、保存等 mutation API、`/api/dy_card/data`、文件上传接口以及 AI/DB 间接依赖的业务接口。
- 每个接口必须使用真实请求路径、方法、query/body/header 参数进行调用，并检查 HTTP 状态码、响应 body、业务成功字段、关键数据字段和错误结构是否符合前后端接口约定。
- 逐一验证成功响应的实际 HTTP 状态码为 200，尤其覆盖 POST 等写接口；另测失败分支，确认失败标识、业务码和既有 HTTP 错误状态未被统一改写为成功。
- 若接口依赖数据库、AI 平台、OpenAPI 或用户身份 Header，必须构造可验证的最小参数；依赖无法满足时，不得跳过验收，必须在交付中明确列出未验证接口、缺失依赖和剩余风险。
- 验收记录保留已调用的接口列表、方法与路径、返回数据检查和失败结论，避免输出身份凭证或敏感响应原文。面向用户的总结按编排 prompt 简述功能；失败或未验证时必须说明阻塞与未完成项，详细清单仅在用户要求时提供。

后端接口验收统一使用 Python 脚本。GET query 必须用 `urllib.parse.urlencode` 编码，禁止手工拼接未编码 URL。

以下 Python 代码块是**文件内容，不是 exec 命令**。先用文件写入工具保存到实际 `APP_ROOT` 下的 `.tmp/` 目录（保留源码换行，不用 exec heredoc 拼接），再调用解释器；调用命令中的 `APP_ROOT` 须替换为实际工程路径。诊断说明写在工具描述中，不拼入命令。

GET 示例，保存为 `.tmp/verify-api-get.py`：

```python
import urllib.request, urllib.parse
params = urllib.parse.urlencode({'keyword': '测试', 'page': 1})
url = 'http://localhost:3000/api/your-path?' + params
try:
    resp = urllib.request.urlopen(url, timeout=10)
    print('Status:', resp.status)
    print('Body:', resp.read().decode('utf-8')[:1000])
except Exception as e:
    print('Error:', e)
    raise
```

单行调用：

```bash
python3 "${APP_ROOT}/.tmp/verify-api-get.py"
```

POST 示例，保存为 `.tmp/verify-api-post.py`：

```python
import urllib.request, json
data = json.dumps({'key': 'value'}).encode('utf-8')
req = urllib.request.Request(
    'http://localhost:3000/api/your-path',
    data=data,
    headers={'Content-Type': 'application/json'},
    method='POST'
)
try:
    resp = urllib.request.urlopen(req, timeout=10)
    print('Status:', resp.status)
    print('Body:', resp.read().decode('utf-8')[:1000])
except Exception as e:
    print('Error:', e)
    raise
```

单行调用：

```bash
python3 "${APP_ROOT}/.tmp/verify-api-post.py"
```

开放域需要启动时的保活检查（按 `server-artifacts.md` 明确无业务服务时跳过）：

```bash
python3 -c "import urllib.request; r=urllib.request.urlopen('http://localhost:3000/v1/ping', timeout=5); print('Status:', r.status)"
```

### 404 排查顺序

新增接口出现 404 时，按以下顺序检查：

1. Controller 是否写了 `@Controller('api')` 前缀。
2. 方法装饰器路径是否与前端 `/api/...` 完全对应。
3. `[module].module.ts` 是否注册了 controller 和 service。
4. `SERVER_ROOT/src/app.module.ts` 是否已在 `imports` 中注册新模块。
5. 首次新增模块文件后，是否重启了 dev 服务。

### 服务端验证顺序

有服务端接口时，复杂需求在 microapp 根目录执行 `pnpm verify`（阶段编排见下文表格）。

verify 之前或并行仍须完成：
- 接口 Python 脚本验收
- 前后端匹配验证（路径、方法、入参、响应 schema、错误结构）

简单需求可跳过 verify，见编排 prompt。禁止手工探活/自检，见编排 prompt Step 5。

涉及数据库时，迁库在 `pnpm verify` 的 static 阶段并行执行 `init-mysql-db`（`pnpm dev` 也会尝试）。失败时说明阶段与未验证项：SQL/缺表可修后重跑 verify；`RESOURCE_INIT_*` / `DATABASE_INIT_*` 按 `microapp-debug-pipeline` 判定为平台开通失败，用产品文案回复用户，不要当业务 bug 修。

服务端产物送审同时受文件数量和压缩包大小限制：

- **文件数校验：** `pnpm verify` 不生成 `server.zip`，先按 `@open-dy/vibecoding-cli` 打包共用的黑名单规则选择输入，再递归展开其中的压缩包，按最终文件数累计；目录和压缩包容器不计数，压缩包内的文件不再套用打包黑名单。ZIP（含同格式归档）、TAR、gzip 和嵌套归档均按展开后的文件统计，包括没有压缩包后缀但内容可识别的归档。发现第 `3001` 个文件立即失败，不必遍历完剩余文件或归档；错误包含停止位置。损坏、加密或不支持格式的压缩包直接失败，不得按一个普通文件放行。大小校验仍按实际进入 `server.zip` 的文件计算，不改为展开后的大小。自定义 `scripts/pack.sh` 无法解析打包规则、缺少 `server/` 或必需文件时直接失败。文件数预检覆盖主工程的 `server/`。
- **文件大小校验：** 同一批文件中任一文件超过 `10 MiB`，或文件总大小超过 `50 MiB` 时失败；错误会列出超限文件和体积最大的文件。大小按压缩前统计，不生成 ZIP。
- **打包规则：** `@open-dy/vibecoding-cli` 的 `SERVER_PACK_EXCLUDES` 按名称精确匹配，`SERVER_PACK_EXCLUDE_GLOBS` 按通配模式匹配；两者都作用于任意层级的文件和目录。依赖、缓存、测试目录、环境文件和私钥等黑名单内容不会进入产物；未命中黑名单的内容会进入 `server.zip` 和镜像。
- **ZIP 与镜像一致：** `scripts/pack.sh` 转发到 `@open-dy/vibecoding-cli`，`@open-dy/vibecoding-cli` 会根据同一份黑名单重写服务目录的 `.dockerignore`，Dockerfile 再通过 `COPY . .` 复制文件。不要手改 `.dockerignore`，后续 `pack` 会覆盖它。
- **必留内容：** `dist`、`Dockerfile`、`package.json`、`run.sh` 必须存在，且不能被排除规则命中，否则 `verify` / `pack` 直接失败。服务端运行时读取的 `sql/`、`scripts/` 和业务资源目录也应保留。

文件数超过 `3000` 时，优先将无需运行的文件移出服务目录。自定义打包脚本可通过 `SERVER_PACK_EXCLUDES` / `SERVER_PACK_EXCLUDE_GLOBS` 声明黑名单，并与 `REQUIRED_SERVER_PATHS` 一起供 verify 解析；旧的 includes 清单仍兼容。标准模板的黑名单由 `@open-dy/vibecoding-cli` 统一维护，调整时须同步 verify 与 pack，再执行 `pnpm verify`。仍然超限时，再改用外部静态资源地址或合并小文件。

文件大小超限时，把视频、音频、图片、字体、模型和大体积数据改用外部静态资源地址（CDN 或对象存储），运行时按需读取；压缩包、导出数据和构建缓存等运行时不读取的文件移出服务目录或加入打包黑名单。不要拆分大文件来绕过单文件限制。

### `pnpm verify` / `pnpm check-runtime-errors`

| 命令 | 用途 |
| --- | --- |
| `pnpm verify` | 完整交付校验（`--auto-start --full`），分两阶段：见下表 |
| `pnpm check-runtime-errors` | 轻量入口：仅 dynamic（默认不 auto-start；服务宜已启动） |
| `pnpm check-runtime-errors --ports-only` | 仅确认端口监听 |
| `pnpm check-runtime-errors --static-only` | 仅 static 并行阶段 |
| `pnpm check-runtime-errors --auto-start --full` | 同 verify |

**`pnpm verify` 阶段编排：**

| 阶段 | 执行方式 | 内容 |
| --- | --- | --- |
| **static** | 并行；全部跑完后汇总失败一并退出 | `pnpm lint`、`pnpm build`、`pnpm init-mysql-db`、feed schema、`@open-dy/vibecoding-cli` 内置 `server.zip` 文件数与大小预检（文件数 `<= 3000`、单文件 `<= 10 MiB`、总大小 `<= 50 MiB`）；build 内的路由门禁会阻断前端静态请求缺少所选服务域路由，以及开放域 `server/src` 调用封闭域高敏 OpenAPI |
| **dynamic** | 串行 | ① 前端及按 `serverArtifacts` 实际需要的后端端口就绪与工程归属检查（默认落地页 10086、卡片 10087、开放域 3000、封闭域 3001；明确为空的域跳过；未就绪且带 `--auto-start` 时，仅在所需端口均安全空闲且无存活 supervisor 时启动 `pnpm dev` 一次，先等 install 就绪再等端口）→ ② `/api/dy_card/data`（存在 `feed/feed-card.json` 时；仅全量；按 `server-artifacts.md` 明确无业务服务的本地数据或前端直连云数据库卡跳过；其余须 HTTP 200 且 `success=true`，`data` 为可解析 JSON 字符串）；前端直连仍须独立验收真实数据库读写 → ③ OpenCard WASM 预览资源校验（全量且使用 WASM 时） |

`/api/dy_card/data` 探活会把运行环境中的 `DOUYIN_OPENID` 作为 `x-tt-openid` 请求头发送到所选服务域。环境变量为空时，探活省略该请求头，并按实际接口响应判定结果。

轻量 `pnpm check-runtime-errors`（无 `--full`）：只跑 dynamic 端口检查，默认不含 10087。

参数：`--timeout <秒数>` 仅与 `--auto-start` 同用，默认 `90` 秒。自动启动日志：`/workspace/tmp/microapp-logs/dev.log`（Linux）或 `<project>/.tmp/microapp-dev/microapp-logs/dev.log`。退出码：`0` 通过，`1` 失败。dynamic 在 restart 后 **timeout 到期**（install 或端口）时，会输出最近一次 `--- DEV_RUN_START ---` 段内的**全部** `[error]` 行。

根据 verify 的实际输出和退出码确认本次覆盖范围，被跳过或未执行的检查不能视为已通过。代码、依赖和运行环境未变化时复用已通过结果，不为寻找成功日志反复读同一文件或重跑端口检查；只有失败、覆盖缺失或相关改动才补跑对应检查。业务操作仍须单独完成。

场景 reference 只负责给出主预览 `RUNTIME_URL`（本 skill 固定 `http://localhost:10086/`）；含 opencard 时，全量 verify 只额外检查 10087 端口。

## UI/UX

视觉 token、布局、容器克制、兴趣卡 widget CSS 以目标工程 **`DESIGN.md`** 为准（douyin-interest-card-design）。兴趣卡先按其中的 Layout、状态信息组织、`.widget-body` 唯一 adaptive、Header / Footer 决策与互动反馈实现；本节只保留实现侧 UX。

- 实现 UI 前先判断应用类型、目标用户和主要使用频率。SaaS/CRM/运营工具应安静、密集、可扫描；游戏和强互动工具可以更表现化；不要默认做营销落地页。
- 默认移动端优先，核心操作路径应高效、可扫描、可重复使用；常见工作流要有完整控制、状态和反馈。
- 用户触发操作后，须产生与控件语义一致的状态变化或可见反馈；不得无响应，也不得用“开发中”“还在优化”等提示代替功能。
- 页面展示的数据、当前状态和最终结果须来自一致的状态流，避免错误计数、操作与结果不一致或前后状态冲突。真实互动数据不得用示例内容伪装；按 `server-requirements.md` 确认的真实随包内容和本地计算可用于完整业务。
- 可交互原型可以暂不接真实服务，但交互和本地状态变化仍须完整。纯视觉稿可以展示未接入的控件，但交付时须说明其仅用于视觉确认，不得声称功能已经实现。“先做一版”或“初版”本身不构成纯视觉稿授权。
- 无法实现的非核心扩展可以移除；用户明确要求的核心功能无法实现时须说明阻塞，不得静默删除、伪装完成或留下无响应控件。
- 工程侧样式入口：Lynx 落地页使用普通 CSS / Taro 基础组件，WebView 落地页按其入口采用 Tailwind / SDK UI，兴趣卡使用纯 CSS 文件；禁止用大量 inline style 承接静态样式。视觉值不要自己编，抄 `DESIGN.md`。
- 可点击热区至少 44x44px；按钮、图标按钮、开关、分段控件等要有明确反馈态。
- 数据加载要有 Loading，空数据要有 Empty，错误要可恢复并可定位。
- 图片加载时保留节点与容器的有效尺寸，以占位层覆盖；等待 onLoad 才显示的节点不使用 display:none。load/error、超时和切图回调按当前图片收口。
- 不要使用浏览器原生 SVG 画装饰图形；图形外层必须有明确宽高，避免渲染失败后布局塌陷。

### 媒体资源与性能

- 展示图片按实际显示区域准备合适的像素尺寸与压缩格式，避免把远大于展示尺寸的原图直接打入代码包。图片保持目标端支持的格式和设计所需清晰度；业务上传图片沿既有上传与压缩规则处理。
- 小程序和兴趣卡需要播放视频资源时，优先用稳定、可访问的 HTTPS MP4 地址作为 `Video.src`，且同样遵循上文「静态资源交付」约束（不得直接固化带时效签名参数或开发沙盒地址）。不能整段视频以内嵌 `data:video/mp4;base64,...` 放入页面代码或业务数据。

### 组件库复用

以下规则用于入口允许组件库的页面；Lynx 主应用使用 Taro 基础组件。

- 组件库中已有视觉容器的组件，如 `Input`、`Card`、`Badge`，不要在外层再套一层重复声明边框/背景的 `View`；需要覆写时通过组件 `className` 或场景样式入口传入。
- SDK UI 的覆写层级和用例从`${SKILL_DIR}/sdk-docs/taro/llms.txt` 按 `ui/input`、`ui/button` 定位；不要猜测声明文件路径。SDK Input 的 `className` / `style` 作用于外层视觉容器，布局包装层只负责排列与间距。
- 组件库缺失且确实是可复用通用组件时，优先补齐到组件库再引用；业务局部结构可以留在页面或业务组件内。

## 校验与交付

- 复杂需求执行 `pnpm verify`（见上文表格）；简单需求见编排 prompt。
- 布局或字号调整后，在实际预览复查对齐、换行与裁字；`pnpm verify` 无运行时错误不代表视觉通过。环境不可用时说明视觉未验证。
- 单项排查可用 `pnpm lint`（git 增量）或 `pnpm build`；另按用户要求逐项操作并核对业务结果，如目标页与内容、筛选结果、导出文件。组件出现或 verify 通过不等于业务验收；环境不支持时标记未验证与阻塞。
- 有接口时须完成 Python 脚本验收与前后端匹配验证；涉及 DB/LLM/OpenAPI 时按本文服务端专项约束执行。
- 交付前按「静态资源交付」检查所有图片、音频、视频等资源来源、远程有效期（`x-expires` / `x-signature` / `Expires` / `lk3s`）、TOS 取链方式及失败兜底，不得遗留开发沙盒地址（如 `aio_server` / `aio_fe`）或会过期的固化 URL。
- 存在 `/api/dy_card/data` 时，按 CardDataModel 章节逐层检查 Controller、Service、Repository 和 Helper，确认关键路径没有被禁止的查询或重操作。
- verify 无法执行或失败时，说明阶段与剩余风险；不要在对话中逐项罗列「已完成校验」清单。
- 预览前核对项目、版本、路由与正文，卡片和承接页分别核对；空包或错包记为预览阻塞。
- 沿既有任务记录保留受测版本、平台、预期、实际、证据和剩余项。工程检查、PC 与真机结果分别记录，区分临时实验、正式修复及未验范围；记录中排除凭据和签名临时参数。

## TodoList 约束

- 涉及多步开发时，如果运行环境提供 `write_todos` / TodoList 工具，必须先调用；若没有该工具，也必须在计划中显式覆盖同等事项。
- Todo 必须覆盖：需求识别、数据来源判定、后端接口规范、前端实现、UI/UX 自查、联调验证；复杂需求最后一项为 `pnpm verify`。
- 有业务数据或服务端接口时，接口实现、Python 脚本验收、前后端联调匹配验证必须作为同一任务链路覆盖，不能拆成互相独立且容易遗漏的步骤。
- 命中兴趣卡时，Todo 必须包含检查 `opencard/src/app.config.ts` 是否配置 `renderType: 'lynx'`，并确认页面级 `*.config.ts` 未重复配置 `renderType`。
- `DATABASE_TYPE=mysql` 时，数据库 Todo 必须包含：只读预检、SQL 文件与接口依赖声明、后台初始化；允许先写不连库代码；复杂需求最后一项为 `pnpm verify`（static 自动含迁库尝试）。`MYSQL_*` 尚未注入时由 worker 等待，继续不依赖数据库的工作，依赖接口返回 503；平台开通明确失败时按 `microapp-debug-pipeline` 处理，禁止改代码绕过。
- `DATABASE_TYPE=cloud_database` 时，数据库 Todo 覆盖 DEV / PROD 只读预检、DEV 集合 / 索引 / 数据回读、业务接口（需要服务端时）及 PROD 声明补齐；声明变更后按 `cloud-database.md` 执行一次轻量预检，不套用 SQL 文件或 MySQL worker 流程。
- 涉及 LLM 或 OpenAPI 的 Todo 必须包含环境延迟注入、失败恢复和错误定位，不能在 import 阶段让服务崩溃。
- 如果涉及代码变更且为复杂需求，Todo 最后必须覆盖 `pnpm verify`。
- 前后端同时存在，或业务数据判定要求建设 server 时，先实现并验收服务端接口规范，再实现前端页面和状态流；纯前端静态或已确认的云数据库直连需求按对应分支执行。
