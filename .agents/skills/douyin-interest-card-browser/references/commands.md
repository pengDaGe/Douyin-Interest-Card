# `interest-card-cli browser` 命令

浏览器操作的统一入口是 `interest-card-cli browser <动词>`，在含 `.dycard/project.json` 的目录下运行。动词固定为 9 个；新增的操作、读取类型和条件只扩展取值，先运行 `interest-card-cli browser describe` 查看当前支持的值，不靠试错枚举。

## 动词

| 动词 | 用途 | 常用写法 |
| --- | --- | --- |
| `open` | 打开带 Feed 外壳的预览并保持 session；可直接进落地页；`--viewport WxH` 指定视口（默认 375x812，已打开的 session 会就地调整） | `interest-card-cli browser open`、`interest-card-cli browser open --scene post`、`interest-card-cli browser open --page landing`、`interest-card-cli browser open --page pages/detail/index`、`interest-card-cli browser open --viewport 390x844` |
| `act <op>` | 执行一个动作，op 为 `click/fill/scroll/press/wait` | `interest-card-cli browser act click --target text:开始答题 --expect text:第 1 题` |
| `read <kind>` | 读取页面信息，kind 为 `map/text/state/layout/console/network/env` | `interest-card-cli browser read map`、`interest-card-cli browser read console --level error` |
| `wait <cond>…` | 等待条件全部满足 | `interest-card-cli browser wait route:pages/result/index stable` |
| `shot` | 截当前页面；`--area face` 只截卡面（343x436，仅卡片页） | `interest-card-cli browser shot --name result`、`interest-card-cli browser shot --area face --name face`、`interest-card-cli browser shot --full`（落地页会临时拉高视口，把内部容器里滚动的内容一次截全，截完恢复视口；回执 `data.fullHeight` 是截图高度，超过 12000px 时 `truncated=true`） |
| `run` | 一次调用顺序执行多步，首个失败即停；步骤里 `open` 了新 session 时，结束（含失败）自动关闭，`--keep-open` 保留 | `interest-card-cli browser run --steps steps.json` |
| `snap` | 一条命令截图：打开 → 按命令行顺序执行 `--click`/`--wait` → 截图 → 关闭 | `interest-card-cli browser snap --area face --name face`、`interest-card-cli browser snap --page landing --full --name landing`、`interest-card-cli browser snap --click text:开始 --wait stable --name after` |
| `close` | 关闭本轮 tab 和浏览器 session；`--clean` 同时删除本 session 的截图和产物 | `interest-card-cli browser close`、`interest-card-cli browser close --clean` |
| `describe` | 列出动词、取值、协议版本 | `interest-card-cli browser describe` |

## 通用选项

- `--session <name>`：session 名，默认 `default`。同一 session 的命令共享页面和产物目录，命令里不需要传任何路径。
- `--in card|host|landing`：操作范围。`card` 是兴趣卡或个人页作品的业务区域，`host` 是 Feed 外壳（标题、`不感兴趣`、卡片下方的外壳按钮），`landing` 是落地页。省略时按当前页面：打开落地页后默认 `landing`，否则 `card`。截图里卡片下方那排按钮属于外壳，点它要加 `--in host`；预览里点外壳按钮不会跳转，看落地页用 `open --page landing`。
- `--target`：`text:可见文字`、`css:选择器`、`id:test-id`、`ref:e3`（来自 `read map`）、`xy:120,300`（仅 click）。在 PowerShell 里给 `xy:` 目标加引号（`--target "xy:120,300"`），`--selectors` / `--fields` / `--steps` 的 JSON 先写进文件再传文件路径，否则逗号和双引号会被 shell 改掉。重复匹配用 `--occurrence N`（从 0 开始）。
- `--expect <cond>`：动作后要成立的条件，可重复。条件：`stable`、`text:文字`、`gone:文字`、`route:pages/x/index`、`request:/api/part`、`ms:800`。
- `--shot [name]`：动作或等待完成后截图；不给名字自动命名。
- 滚动：`act scroll --position top|bottom` 或 `--delta <px>`，滚的是当前页面；`--target` 只用于把某个元素滚进视野。`scroll` 不接受 `--value`，`xy:` 目标只能用于 click。
- `--timeout 30s`：单条命令的等待上限，数字默认是秒，也可写 `1500ms`。

## 回执

每条命令在 stdout 输出一行 JSON：

```json
{"protocol":1,"ok":true,"code":"OK","verb":"act","session":"default",
 "page":{"scene":"feed","in":"card","route":"","url":"..."},
 "outcome":"confirmed","expect":[{"cond":"text:第 1 题","ok":true}],
 "data":{},"artifacts":[{"kind":"screenshot","path":"..."}]}
```

- `ok=false` 时看 `code`、`error` 和 `nextSteps`。`nextSteps:["open"]` 表示 session 已失效，先重新 `open`。
- 退出码：`0` 成功；`1` 业务失败（找不到目标、条件不满足）；`2` 用法错误；`3` 环境受阻（浏览器/CDP 不通、dev 服务未就绪）。
- `outcome`：动作为 `not-dispatched/unknown/confirmed`。`confirmed` 只说明动作已派发，业务是否生效看 `expect`。`unknown` 时先 `read state`/`read text` 核对，不要直接重复点击或提交。
- `artifacts[].path` 是已下载到本地 `.dycard/artifacts/browser/<session>/` 的截图和读取回执，截图需要实际目检；`remotePath` 是沙箱里的原路径。
- 产物目录：同名截图（如 `--name landing`）覆盖上一次的文件，只有同一次 `run`/`snap` 里重名才加 `-2` 后缀；沙箱里每次命令顺带清理 24 小时前或最新 40 个以外的旧文件。
- `code=PREVIEW_WAIT_TIMEOUT` 表示页面正常响应但没达到条件，按业务状态排查，不是浏览器故障。

## 读取

| kind | 内容 | 选项 |
| --- | --- | --- |
| `map` | 当前页面类型、frame 层级、路由、滚动位置、可点目标；卡片页还给出 `business.cardArea`（卡片在页面上的位置，和截图同一坐标系），画出来的卡片带 `drawn: true` 和 `hint` | — |
| `text` | 当前业务文档的可见正文和状态 | `--route pages/x/index` 绑定落地页文档 |
| `state` | 不带 `--fields` 同 `text` 但不含正文；带 `--fields` 时按正则提取字段并留下不可覆盖的观测回执 | `--fields '{"score":{"type":"number","pattern":"得分：([0-9]+)","group":1}}'` |
| `layout` | 指定节点的尺寸、位置和样式 | `--selectors '[".card",".btn"]'`（最多 10 个） |
| `console` | 业务 console、运行时错误和编译错误 | `--level error\|warning\|all`、`--clear`、`--reload`（仅落地页）；`--detail` 取完整堆栈和失败请求，可加 `--duration 8000 --reload` |
| `network` | 被动记录一段时间内匹配的请求和响应 | `--match /api/ --duration 8000` |
| `env` | dev 服务、WebGL、浏览器控制面和当前 session 是否可复用 | — |

## 常见流程

答题卡：

```bash
interest-card-cli browser open
interest-card-cli browser read map
interest-card-cli browser act click --target text:开始答题 --expect text:第 1 题
interest-card-cli browser act click --target text:A --expect stable --shot q1
interest-card-cli browser close
```

卡到落地页：先点卡内 CTA，再打开落地页并核对路由。

```bash
interest-card-cli browser act click --target text:查看详情
interest-card-cli browser open --page landing --expect stable
interest-card-cli browser read map
interest-card-cli browser act scroll --position bottom --shot landing-bottom
```

画出来的卡片（canvas 或图片绘制，没有 DOM 文字，`read map` 回执里 `business.drawn=true`、`tapTargets` 为空）：`text:` 目标点不到，先截图找位置，再在 `business.cardArea` 范围内按坐标点击。

```bash
interest-card-cli browser read map
interest-card-cli browser shot --name before
interest-card-cli browser act click --target xy:187,560 --expect stable --shot after
```

坐标是页面坐标，和 375x812 截图上的像素一致（`--area face` 截出的卡面图要加上 `cardArea.x/y` 偏移）。点完对比前后截图确认是否生效。

已知坐标、只要点击后的图时，一条 `snap` 即可（`--wait stable` 等动画停下再截）：

```bash
interest-card-cli browser snap --click xy:187,560 --wait stable --name after
```

个人页作品用 `interest-card-cli browser open --scene post`；业务区域仍是 `--in card`，不要把 `post` 当作范围。

多步合并成一次调用（每步是一个 argv 数组）：

```json
[["act","click","--target","text:开始答题","--expect","text:第 1 题"],
 ["act","click","--target","text:A"],
 ["shot","--name","after-a"]]
```

```bash
interest-card-cli browser run --steps steps.json
```

只要一张图时用 `snap`，不必手动 `open`/`close`：

```bash
interest-card-cli browser snap --click text:开始答题 --wait text:第 1 题 --area face --name q1
```

## 规则

- 每个动作后用 `--expect` 或随后的 `read` 核对真实结果，不把退出 0 当成业务通过。
- 定位失败先看回执的 `error` 和 `nextSteps`（找不到卡内目标时会提示 `--in host` 或落地页），再 `read map` 或 `read text` 观察，修正一次；仍失败留证并停止该动作。
- 动作回执 `data.hint` 指出动作执行了但没生效（例如滚动没移动），按提示换写法。
- 页面空白或点了没反应，先 `read console`。
- 涉及支付、删除、外部发送或真实个人信息的动作先取得授权。
- 任务结束运行 `interest-card-cli browser close`（`snap` 和自己打开浏览器的 `run` 会自动关闭）。
