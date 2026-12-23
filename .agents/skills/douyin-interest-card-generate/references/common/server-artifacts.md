# 兴趣卡的服务端产物

## 工程实际部署方式

完成服务端必要性判断及实际代码迁移后，在 `config/card-routing.json` 顶层显式写 `server_deploy_mode`：整个工程无业务服务端写 `none`，任一域仍有真实业务服务写 `vefaas`。该字段与平台 `INTEREST_CARD_DEPLOY_MODE` 分别表示实际实现和部署预期，不能互相覆盖。保留原有两个 Empty 字段并独立核对每个域。

平台预期为 `none` 时 verify 必须阻断实际 `vefaas`；实际 `none` 必须两域 Empty 都严格为 `true`、业务路由为空，仍执行旧有真实业务注册与请求检查。`cardData.serviceDomain` 独立声明为 `open` 或 `closed`，无服务端也必须保留，用于前端能力、数据库及构建的服务域判定。预期为 `vefaas` 时允许实际 `none`，不为了相等而恢复后端。仅验收 `none` / `vefaas` 部署方式，其他模式报配置或版本异常。

新建或业务续改均显式声明；历史工程尚未接入平台预期态时，缺少新字段沿用旧校验。首次在注入预期态的沙盒中 verify 时，缺少新字段会在构建和端口等待前报错，按真实代码补齐；不自动把平台值复制进去。`--static-only` 和 `--ports-only` 同样检查。安装脚本的 `open` / `closed` / `none` 只为其准备的工程写对应实际值，后续业务迁移仍由 Agent 完成。

普通新模板仍含开放域业务，初始声明为开放域 `false`、封闭域 `true`，卡片路由为空。`open` / `closed` 安装补齐两域声明并保留已有字段；未分类的现有服务保留为必需，只有不存在的服务或与当前健康模板一致的封闭域可自动声明为空。迁移仍按真实业务重新核对，不能机械翻转标记。

verify 使用与 dev 一致的 shell、项目 `.env.dev` 环境优先级，按 `SERVER_PORT` / `CLOSED_DOMAIN_SERVER_PORT` 等待和探测服务。浏览器优先读取运行状态的 `serverPort` / `closedDomainServerPort`，其次项目 `.env.dev` 和进程同名环境，默认 3000 / 3001。实际本地 CLI 必须支持该行为及 `none` 跳过，不能仅凭平台 Skill 发布推断已升级。

默认 CardData 以忽略注释、空白、引号格式的语法指纹和真实注册证明核对；运行逻辑变化仍拒绝。MR 源码归档验收不表示生产固定版本已更新；正式交付前发布对应 CLI、更新模板版本及锁文件，并核验实际安装内容，不猜测最低版本。

先完成 [服务端必要性前置判断](server-requirements.md)，使用其中的全项目结论及逐域证据执行本文件；需要服务时沿用 `private-data-intent-routing.md` 已确定的服务域与冲突处理。必要性未知时返回前置判断调查，不在本文件另作默认判定。

已确认无需业务服务的分支使用随包 CardData；前端直连云数据库的动态查询和 mutation 按已核实的公开 SDK 执行，结果映射为 CardDataModel，保留 Loading / Empty / Error 与重试，不请求 `/api/dy_card/data` 兜底。云数据库资源、集合与权限继续按 `cloud-database.md` 准备，Empty 不表示无数据库。

在本轮实现完成后、验证和打包前，向 `config/card-routing.json` 合并以下字段。示例为已判定开放域且卡面和落地页都不依赖服务端；封闭域保留 `closed`，不因取消服务端切域：

```json
{
  "version": 1,
  "server_deploy_mode": "none",
  "cardData": {
    "path": "/api/dy_card/data",
    "routes": [],
    "serviceDomain": "open"
  },
  "serverArtifacts": {
    "serverFileEmpty": true,
    "closedDomainServerFileEmpty": true
  }
}
```

| 实际依赖 | `cardData.serviceDomain` | `serverFileEmpty` | `closedDomainServerFileEmpty` |
|---|---|---|---|
| 卡面本地，落地页也无后端 | 按能力和数据域声明 `open` 或 `closed` | `true` | `true` |
| 卡面或落地页前端直连云数据库，整个项目无其他服务端依赖 | 按能力和数据域声明 `open` 或 `closed` | `true` | `true` |
| 卡面内容本地，落地页使用开放域业务接口 | `open`（保留生产 Feed 取数契约） | `false` | `true` |
| 卡面使用开放域后端，无封闭域业务 | `open` | `false` | `true` |
| 卡面使用封闭域后端，开放域只有启动骨架 | `closed` | `true` | `false` |
| 两个域都有业务 | 按卡面依赖选 `open` 或 `closed` | `false` | `false` |

`true` 表示该域明确无实际业务依赖，`false` 表示有业务服务。两域默认 `/api/dy_card/data` 和 CardDataModule 保持注册；默认返回 `{"success":true,"data":"{\"__noServer\":true}"}`，不提供示例业务内容，不因默认入口存在就判为非空。旧产物没有标记表示未知；先完成必要性审视，不能只因续改样式或字段缺失就补 `true`。写入时保留 `cardType` 等其他字段。已经落过 `true` 的域恢复业务服务时必须显式写 `false`。

## 新建与续改

CLI `create --blank` 和复制旧工程都继承源会话归档；升级模板或 Skill 不会自动迁移复制结果。先检查两域默认 CardData、模块注册、前端调用、落地页、任务和回调，按必要性结论迁移真实内容和计算、清理旧请求，最后改声明；不能只改 Empty。

`none` 安装只自动处理与当前模板一致的服务端源码及标准数据源；任一域存在定制源码或无法确认时，在写入前报错，按下文原地迁移，不重试 `--force`。本地内容尚未实现时 `localCardData` 保持 `null`，展示 Empty；补齐真实内容后再返回 CardDataModel，不能用模板提示或按钮冒充业务内容。

- 确认整个项目没有业务服务时，新项目用 `init.sh <root> --with opencard --opencard-service-domain none`；已初始化且确实需要补装卡片时用 `install-opencard.sh <root> --service-domain none`。这里 `none` 是安装方式，只声明部署方式与 Empty，不写入服务域；保留工程已有 `open/closed`，缺失或历史 `none` 先按证据修正，不默认开放域。新模板保留已判定的开放域初始配置，封闭域项目按判定更新并重启验收。安装为现有服务工程补齐缺失的默认 CardDataModule，不搬迁、删除或覆盖已存在的模块。将真实随包内容写入 `opencard/card-data/local-data.ts`，沿用 `resolveCardData()`；当 `stateData` 和 `userInitialData` 缺失或不可用时，直接使用随包内容。不得补发 `/api/dy_card/data`。若落地页仍有业务服务，Feed 的中心短路不会命中，沿用原有 `/api/dy_card/data` 契约。
- 确认整个旧项目的业务服务已不再需要后，原地清理不用的真实业务，将默认 CardData 实现恢复为 `__noServer`，保留接口和模块注册；参照当前模板的 `src/services/card-data.ts` 与 `install-assets/card-data-source.ts` 局部合并取数逻辑，移除直连旧业务接口的调用。保留 UI、落地页和现有卡片身份，不要求重新安装，勿用 `init.sh` 或 `--force` 重建。
- 恢复需要服务端的动态卡时按当前真实依赖补上业务模块和 `cardData.routes`，使用远程数据源 `opencard/src/services/card-data-source.ts`，并按需迁移既有取数逻辑。前端直连云数据库不因动态数据恢复该接口。只有真实存库需求才初始化对应数据库，云数据库不引入 SQL。需要服务端的卡继续使用 `stateData → userInitialData → /api/dy_card/data`；现有授权和封闭域切换约束照常执行。
- 按审视结论完成无业务服务迁移并将域标为 `true` 时，移除对应已不用的真实业务路由、任务和初始化；默认接口返回 `__noServer`，不能提供假卡片。开放域仍保留可启动骨架（包括默认 CardData、`/v1/ping`、端口 3000、Dockerfile 和 run.sh），最终始终产出 `server.zip`；封闭域标为 `true` 时不产出封闭域服务包。

## 存量项目双向切换

必要性结论和当前到目标的映射统一见 `server-requirements.md`。本节只执行已确定的路径；迁移保留 UI、卡片身份、实际业务结果和数据库数据，已有服务域切换、数据库写入及发布权限规则继续适用。

**配置声明与冲突校验**：verify 要求新建和存量项目均在 `config/card-routing.json` 显式填写两个布尔值 Empty 标记及 `cardData.serviceDomain=open/closed`；缺失或非法时，在构建、启动或端口检查前报错，`--static-only`、`--ports-only` 同样检查。两域都严格为 `true` 时允许任一合法服务域，但 `cardData.routes` 必须为空，按 Empty 跳过本地业务服务探测。任一域仍有业务时，卡片选中域必须为 `false`，保留真实路由、业务注册及请求检查。历史 `serviceDomain=none` 必须按能力、数据流和原服务域证据迁移；不能默认改成 `open`，也不能只翻 Empty 绕过校验。

切换属于已有工程续改，先执行 `legacy-project-compatibility.md` 的只读检查。四个方向均由 Agent 执行「确认目标 → 局部同步解析器、数据源、业务模块、必要工程入口和实际 CLI 依赖 → 声明 → 重启验收」。不要求调用安装脚本；新建或确实补装才按 `open / closed / none` 准备模板。保留默认接口及模块、UI、卡片身份、仍在使用的业务和数据库数据。

1. 使用 `server-requirements.md` 的依赖证据与本轮目标选择下列执行路径。落地页或其他调用方仍需服务时，保留 Feed 取数契约和相应域的 `false`。
2. **有服务端 → 无业务服务**：将已确认可随包提供的真实内容迁入 `opencard/card-data/local-data.ts`，或接通符合条件的前端云数据库调用；清理已不用的真实业务、路由、任务及初始化，将默认 CardData 实现恢复为 `__noServer`，保留两域默认接口与模块注册。局部合并解析器、本地数据源和页面状态；不删除数据库资源或数据。
3. **无业务服务 → 有服务端**：按真实依赖选择 `open` 或 `closed`，在所选域现有入口中接入真实 CardData、业务模块、鉴权及所有相关路由。封闭域服务缺失时先按兼容规则接入。同步远程数据源，接通 `stateData → userInitialData → /api/dy_card/data`，目标域 Empty 显式写 `false`；前端直连云数据库不因此恢复服务端取数。仅有默认入口不表示业务已恢复。
4. **开放域 → 封闭域 / 封闭域 → 开放域**：先完成 `private-data-intent-routing.md` 要求的授权及冲突处理，确认目标服务工程存在，再由 Agent 将整张卡的真实业务、其他卡片接口、依赖及鉴权局部迁入目标域。原域默认 CardData 保留，已不用的实现恢复为 `__noServer`；原域其他调用方仍需的业务保留，独立核对原域 Empty。同步解析器、远程数据源和必要入口，不自动搬迁或卸载默认模块。
5. 完成代码迁移后按实际依赖合并 `cardData.serviceDomain`、`cardData.routes` 和两个 Empty 标记，保留其他配置字段。整个项目无业务服务时只将部署方式设为 `none`、路由清空、两域设为 `true`，服务域仍按能力和数据流保留或明确为 `open/closed`；恢复业务的域显式写 `false`，另一个域独立核对，不能机械反转两个标记。无存库需求不创建数据库；取消服务端不删除数据库资源或业务数据。开放域始终保留发布骨架与 `server.zip`，不是删除 `server/`。
6. 先完成下文的启动、校验与打包入口核对，再重启项目标准 `dev` 入口，使进程、端口等待和配置一致，按下表及本文件验收规则验证。发布时按原有预检流程重新交付代码和同版路由元数据，回读 DEV / PROD 各自的 Empty 状态并验证真实 Feed；只改源配置或 TCC 不会迁移已发布旧包。

| 切换结果 | 必须验证 |
| --- | --- |
| 整个项目无业务服务 | 无 `stateData` / `userInitialData` 仍能用随包内容渲染；无内容展示 Empty；无 `/api/dy_card/data` 兜底请求；有效 `stateData` 仍优先 |
| 恢复服务端业务 | 对应域为 `false`，业务端口就绪；缺少初始数据时真实接口返回并被页面使用，不能仍只展示本地内容；Loading / Empty / Error 与鉴权行为正确 |
| 服务端同域续改或跨域迁移 | 目标域真实接口、注册、路由与数据源一致；鉴权和业务结果正确，受限数据不出域；原域仍需的其他业务继续可用，两域 Empty 与实际职责一致 |
| 卡面本地、落地页仍需服务 | 保留 Feed 取数契约和实际业务域 `false`；落地页请求与原业务可用，不能被 `none` 短路 |
| 前端直连云数据库 | 验证真实查询、所需写入、刷新及权限拒绝；整个项目无其他后端依赖时不恢复 CardData 接口 |

未执行的运行、打包或平台验证必须单独列为未验证，不能用脚本执行成功或静态检查代替。

旧版或定制解析器按所需语义局部合并，保留定制行为，不要求文件全文与模板一致。`--reuse` 仅供确实补装时保留 UI，安装脚本只补齐默认模块和标准数据源，不承担业务迁移、CLI 升级或启动脚本同步。`none` 安装不能自动把未知的定制服务判为空；该类已有工程按上述局部迁移执行，不能用 `--force` 绕过判断。

## 切换前核对模板与实际执行版本

切换有业务服务与无业务服务，或切换开放域与封闭域时，必须核对实际执行入口是否支持目标语义。重新对话、读取新版 Skill 或修改 Empty 标记，都不会自动更新已有工程的脚本、已安装依赖、数据源和沙盒镜像。“当前模板”指本轮实际加载且已交付的 Skill 内模板，版本沿用其完整声明；不改成 `latest`，不照抄历史对话中的版本号。

| 核对对象 | 本轮必须确认 |
| --- | --- |
| 根及 `opencard/package.json` | `dev`、`verify`、`build`、`pack` 实际委托到何处；`@open-dy/vibecoding-cli` 的声明与实际安装版本均支持目标语义，不能只改 manifest |
| 启动入口 | 对照模板 `scripts/dev_run.sh` 及服务端 `start:dev`；实际执行的 CLI 按 Empty 控制必需服务、端口等待及初始化，空域骨架失败只告警，有业务失败仍阻断 |
| 校验与打包入口 | 对照实际使用的 `scripts/verify.mjs`、路由校验及 pack 委托；无业务服务不探测 CardData 接口，有业务按目标域验证；始终交付开放域 `server.zip` 和同版路由元数据 |
| 卡片取数与页面状态 | 局部合并当前模板的 `__noServer` 解析、本地或远程数据源及 Loading / Empty / Error；恢复服务后真实接口被使用，保留有效 `stateData` 优先级 |
| 浏览器工具与沙盒 | 实际使用的浏览器脚本支持 `none` 与开放、封闭域探针；新建隔离会话核验沙盒镜像，仍验收真实页面、交互与请求 |

还须核对实际解析的 `@open-dy/vibecoding-cli` 安装目录及其 verify 委托：实际入口在构建和端口等待前调用 `validateServerDeployMode`，传入与 dev 一致的有效 `INTEREST_CARD_DEPLOY_MODE`；校验器拒绝平台 `none` 与工程 `vefaas`、缺失实际模式及不一致的 Empty / 路由声明。包名、版本号、锁文件或旧 verify 成功不足以证明该门禁生效。缺少门禁时更新已交付的 CLI 并回查安装内容；仍不具备时报告阻断，不改平台环境或弱化校验。门禁存在也不替代 Agent 对全部业务依赖的审视。

已有入口已兼容时保留；不兼容时按 `legacy-project-compatibility.md` 局部合并本轮必需差异，保留业务及自定义步骤，不重新初始化或整文件覆盖。CLI 本地模式中，受保护的启动、校验、打包脚本交平台 Agent 修复后再 `pull`，不得本地修改后强行 `push`；依赖更新与重启按该模式规定执行。

四个切换方向都必须完成此项核对：根及 `opencard/package.json` 局部合并本轮已交付的 CLI 声明及必要 scripts；实际安装未更新时按项目规则安装依赖，`opencard/` 使用 `pnpm --dir opencard install --ignore-workspace`。根依赖由标准 `dev` 入口安装时须确认安装完成及实际解析版本。同步 `dev_run.sh`、实际 verify/build/pack 委托、解析器、目标数据源与页面状态后，再完成配置声明与重启；仅运行安装脚本、仅修改 manifest 或重开对话均不算完成。

平台 Skill 必须发布到本轮环境实际选用的 Skill ID / 版本；新对话后检查实际加载目录和版本，不能以“已发布”或“重新对话”推断已生效。`interest-card-cli` 本地 Skill 和浏览器 runtime 随用户 CLI 包交付，平台 Skill 发布不会更新它们，须升级用户 CLI 并刷新其安装的 Skill。工程 CLI 与 SDK 分开核对：只修改启动、校验、打包编排或模板取数代码，不因此要求发布 SDK；使用了未交付的 SDK 能力时才需要对应 SDK 发布。

## 验收

补装在写入 UI、模块或配置前核对完整性：已有残缺 CardData 模块或自定义 `cardData.path` 与新声明不兼容时，保留原工程并由 Agent 局部迁移。安装默认片段不改各域已有编译配置、路径别名及 include 范围。

空域默认入口须同时核对已交付运行源码及路由提取器对实际 Module、Controller、Provider 的注册证明，不能凭路径或残留目录豁免业务。纯 interface/type 扩展不增加业务依赖，类型文件中的运行代码仍拒绝；旧工程同步两域提取脚本，缺证据时保留默认模块并修复提取入口。

浏览器预检与根 verify 共用显式业务语义：所选域 Empty 为 `false` 时拒绝 `__noServer`；可信宿主提供的 `DOUYIN_OPENID` 按已有约定透传到 `x-tt-openid`。缺合法身份时保留原鉴权失败，不伪造凭证。

空开放域的骨架启动入口 `server/scripts/start-server.js` 也须读取同一配置，严格为 `true` 时不创建数据库初始化 worker；旧项目按当前模板局部合并，不能只升级 CLI。封闭域显式为 `false` 时，即使工程缺失，dev / verify 也必须报错；空封闭域工程仍存在时须取得有效路由快照，缺失或提取失败不能按空路由放行。空域允许 `/v1/ping` 和已核对的默认 CardData 注册，仍拒绝静态业务请求及真实业务注册。

无服务端默认响应使用 `{"success":true,"data":"{\"__noServer\":true}"}`，与网关、FaaS 的 TCC 配置一致。前端严格识别 `data` 解析后顶层的 `__noServer === true`，保留有效 `stateData` 优先级，停止业务接口兜底并读取随包内容；没有随包内容时展示 Empty。旧 `{}` 不作为该标记。续改项目必须局部同步数据解析器、对应数据源与页面 Empty 状态，已发布旧包不会因 TCC 变更自动升级。详细协议见 [Card 数据模型](card-data-model.md)。

启动预览前完成上述标记，使用项目标准 `dev` / `verify` 入口。明确为空的域不等待后端端口，不启动其数据库初始化监听；如果对应 `package.json` 保留非空 `start:dev`，开发入口仍清理对应端口并尝试启动骨架（开放域默认 3000、封闭域默认 3001），启动失败记录警告并继续前端预览。没有启动脚本时跳过；未标记或有业务的域沿用必须启动、失败报错及端口验证。无存库需求时不初始化数据库；前端直连云数据库仍按 `cloud-database.md` 完成独立的资源准备。骨架启动不改变 Empty 声明，也不新增业务取数探针。

沙盒就绪判断按 `config/card-routing.json` 的开放域标记动态决定是否等待开放域端口；前端端口仍必须就绪。未标记或明确为 `false` 时沿用原有启动和验证。更改任一域的服务依赖后，完成业务代码和标记修改，再重启 `dev`，使进程与配置一致；不得手动启动空后端来绕过预览等待。

保留 `feed/feed-card.json` 及其 `DataFetchMode="dynamic"`。验证卡片构建、前端及实际需要的后端端口和路由；明确无业务服务的本地数据卡或前端直连云数据库卡跳过 `/api/dy_card/data` 探针。看打包目录的 `card-routing.json` 及 ZIP，并用无 `userInitialData` 的真实预览确认仍可渲染且没有请求该业务接口；前端直连分支必须验证真实云数据库查询、所需写入、刷新及权限拒绝。混合场景继续验证落地页实际服务请求。

浏览器预检读取工程 `config/card-routing.json`，仅文件不存在时兼容根目录旧路径。两个 Empty 严格为 `true`、服务域为 `open/closed` 且无业务路由时跳过本地 CardData 探针，继续真实页面验收；前端云数据库仍须验证真实读写和权限，跳过业务探针不表示数据库验收成功。端口按本文前述运行状态及项目环境规则读取。旧配置缺少声明时保留原探针，冲突或损坏的配置报错，不能把 `dynamic` 单独当作必须后端的证据。

根工程的完整 `pnpm verify` 静态检查 `cardData.routes` 在所选域注册；另一域可以保留默认 `/api/dy_card/data`，两域真实卡片业务重复注册仍报错。空域默认入口按本轮交付片段核对源码，不能仅按路径豁免定制业务；该静态检查不代替 Agent 对任务、初始化和全部调用方的必要性审视。主应用和 OpenCard 可静态解析的相对请求按所选域或既有封闭域规则匹配。完整运行阶段 GET 所选域 `/api/dy_card/data`（3000 / 3001），校验 HTTP 成功、`success === true`、`data` 为非空 JSON 字符串且解码为对象；显式有业务时不能返回 `__noServer`。双域为空且选择 `none` 时跳过该请求，仍检查空域真实业务注册及旧接口静态请求。`--static-only` 不请求接口，`--ports-only` 不执行 Feed 响应及页面运行检查；单独 OpenCard verify 不替代根工程检查。静态匹配不核对 HTTP 方法，跳过动态 URL 和完整外部 URL；其他接口、鉴权、写入及真实 Feed 仍须逐项验收。

本地通过之后仍需在测试泳道验证 Feed 分发能接受网关响应：`/api/dy_card/data` 当前消费 `success=true` 且 `data` 是非空 JSON 字符串，HTTP 200 空响应不能作为验收。网关命中前、降级或查询异常时仍会转发到原 FaaS；没有业务接口的项目不能靠返回空响应证明 Feed 分发可用。

涉及沙盒就绪协议升级时，先发布沙盒并用新建隔离会话确认实际镜像和无后端预览状态，再发布依赖它的 CLI / Skill，最后新建项目验收。滚动发布完成或模板已更新不能替代会话镜像核验；已有会话不会自动换镜像。服务端骨架的兼容启动不能代替该发布顺序。
