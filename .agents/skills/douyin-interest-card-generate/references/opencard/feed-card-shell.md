# 兴趣卡外壳（`card-app/feed/feed-card.json`）生成

兴趣卡除了 `opencard/` 子应用的渲染代码，还必须在根工作区下生成 `card-app/feed/feed-card.json`。字段结构、约束和取值以校验器实际使用的 Schema 为准；服务域仍根据当前工程真实状态确认。本文件只补充 Schema 无法完全表达的执行流程、素材工具调用与边界。

## 执行流程

按顺序执行，不得跳步或复用记忆里的 Schema：

1. **读取服务域与 Schema**：先读取 `config/card-routing.json`，按真实卡片服务域确认 `open` 或 `closed`；两域均明确无业务服务时按 [服务端产物](../common/server-artifacts.md) 使用 `none`。三种情况共用同一字段契约。按[选择 Feed Schema](#选择-feed-schema)读取校验器实际使用的文件，禁止复用历史 Schema。
2. **信息查询**：不清楚用户意图时可使用搜索工具，但不得据此臆造字段值。
3. **素材生成与工具调用**：见下节。图片、视频、分享链接必须来自注入工具的真实返回；非 SAR 兴趣卡的背景音乐默认优先按当前卡片内容生产，只有用户明确要求使用曲库/复用默认音乐时才曲库匹配；生产失败再用曲库兜底。SAR 兴趣卡背景音乐按下节的游戏音频规则准备。禁止伪造任何占位符或示例 URL。
4. **数据写入**：素材与链接就绪后，再读取当前 `card-app/feed/feed-card.json`，解析 JSON 并仅更新本次目标字段，保留其他字段及等待期间的修改；文件不存在时才按 Schema 新建。同一配置文件的写入串行执行，不用历史快照、模板值或手工拼接的整段旧文本替换，也不用旧对象覆盖整份文件。写入前发现文件已变化或文本替换零命中时，重新读取并基于最新值重做局部更新，不用 `replace_all` 绕过。写后回读，确认目标值生效且非目标字段保留。不输出 Markdown 代码块、注释或额外说明。
5. **数据校验**：写入或修改 Feed 配置后，在 card-app 项目根目录执行 `pnpm validate-feed-card`；完整 `pnpm verify` 已覆盖最终文件时不重复执行。非空的 `BgMusicUrl` 会实际完整下载预检，下载失败、超时、空文件或错误响应均阻断校验；失败按报错逐条修，修复或替换为真实可下载的音乐地址，不要删字段绕过校验。
6. **最终回复**：身份与校验均通过后，向用户输出固定文案：「已生成相关卡片，可在右侧预览区查看。」身份仍有阻塞时说明未完成项，不输出成功文案。

## 选择 Feed Schema

CLI 按以下顺序选择首个存在的 `custom-card-schema.json`：项目的 `scripts/schemas/`、项目的 `feed/`、CLI 内置文件。改存量项目的 BGM 时，先在**实际生效的本地 Schema** 中核对 `properties.BgmConfig`。若不支持该字段，只从 `${SKILL_DIR}/templates/taro/feed/custom-card-schema.json` 同步这个字段的定义，保留项目的其他约束。两处都没有本地 Schema 时，将 Skill 模板同步到 `feed/custom-card-schema.json`，再写配置；不要依赖旧版 CLI 的内置 Schema。

## 素材生成与工具调用

- **图片生成 / `CardBackgroundUrl`**：从当前加载信息确认设计 Skill 的实际根目录 `DESIGN_SKILL_DIR`，完整执行 `${DESIGN_SKILL_DIR}/references/widget.md` 的「背景图 CardBackgroundUrl」四步；旧 `CardBackgroundUrl.md` 已迁至该章节，不拼接固定兄弟目录。最终图须为 9:16 的非隔行 8 位 RGB 或 RGBA PNG，底部 30% 不透明、低纹理，与 `PrimaryColor` 同色相（低饱和度颜色需接近）。
- **SAR 游戏音频**：按 [SAR 背景音乐与其他音频资源](../sar/sargame.md#背景音乐与其他音频资源)接入游戏内播放。联合构建会清空 Feed 的 `BgMusicUrl` 并关闭其自动播放。首次初始化前若当前 Schema 仍要求合法地址，复用已有的合规地址，或暂用曲库地址完成前置校验。游戏 BGM 和音效统一走 SAR 素材流程。
- **普通兴趣卡背景音乐 / `BgMusicUrl`**（必填）：**默认只写入 `feed/feed-card.json`**，由宿主按该字段播放；⛔ **禁止**在 `opencard/src/**` 或落地页里自行实现背景音（如 `<audio>`、播放器组件、循环播逻辑）。自定义卡必须写入可循环 BGM。URL 必须是真实 https 地址，完整保留 query，禁止伪造、示例 URL、本地路径、空字符串或省略字段。背景 `type` 仍为 `image` / `video`（有无音乐只看是否带合法 `BgMusicUrl`，不要把 type 写成 `bgm`）。按以下顺序取值：
  1. **默认优先生产**：除非用户明确要求使用曲库、复用默认音乐或保留已有合法 `BgMusicUrl`，都视为需要按当前卡片内容生产 BGM；不要因为用户只说「带音乐」或未提音乐细节就走默认曲库。
  2. **按内容生产**：先完整阅读 `${SKILL_DIR}/references/opencard/bgm-pe.md`，按其中流程编译 PE（理解场景/情绪/能量/禁区 → 风格≤2、BPM、调性、乐器、律动、质感与循环禁令；缺失信息用 PE 默认值补齐，不反问）。再调用 `mm_tool_music_*`（或同类）：`prompt` = 编译好的单段 PE；**必须** `is_instrumental: true`，`lyrics` 留空或不传；**必须**传 `name`（短中文曲名，贴卡片主题）；**禁止**在 `prompt` 里写无人声相关表述。取返回的真实 https URL 写入 `BgMusicUrl`。
  3. **曲库仅作显式选择或兜底**：只有用户明确要求使用曲库/默认音乐/不生成，或生产失败重试后仍不可用时，才读取 `${SKILL_DIR}/references/opencard/bgm-catalog.json`。按卡片主题/情绪与曲目 `summary`、`tags` 语义匹配（`tags` 是风格/情绪/乐器/场景，不是「背景音乐」这类品类词；曲库全部条目均可作循环 BGM）。命中则把该曲目 `url` 原样写入 `BgMusicUrl`；兜底仍未命中时使用曲库任一条 `url`。
  生成失败可重试；仍失败必须走曲库兜底。禁止因失败省略本字段。可与背景图并行（默认生产不依赖生图返回；曲库兜底也不依赖生图返回）。
- **视频生成**：本卡型（自定义卡）默认不需要视频背景；如后续引入需要视频的字段，视频比例强制 `9:16`，同样禁止伪造 URL，失败可重试。
- **`Button`**：4～6 字符的引导性动作词，仅中文汉字、英文字母、数字和标点；不含空白、emoji、音符等符号。
- **`AppID` / `CardAppID`**：按 Schema 字段描述分别执行 `printf '%s' "$APP_ID"`、`printf '%s' "$OPEN_CARD_ID"`，将有效输出原样填入对应字段。输出为空时只允许草稿留空，按 `SKILL.md` 的身份缺失规则处理；模板中的 `testAppId` 不是项目身份，即使分享链接工具返回成功也不能使用。生成 `PageURL` 前及交付前核对字段与对应环境变量一致。
- **`PageIndex`**：不能以 `/` 或 `http` 开头；非空路径使用已注册的页面路径，可携带 query（如 `pages/index/index?from=feed`）。按 Schema 描述判断，默认小程序（`tt07e3715e98c9aac0`）按业务约定生成路径；自定义小程序无用户输入路径时填空字符串。
- **`PageURL`**：必须调用「获取小程序分享链接工具」生成，取返回中的 `UgUrl`。必填参数：`AppId`（等于 `AppID`）、`Query`（等于生成的 `PageIndex`）、`ShareChannel`、`Channel` 均为 `"copy"`。**必须先生成 `PageIndex`，再生成 `PageURL`；`AppID` 或 `PageIndex` 变更时，`PageURL` 必须重新生成。**
- **`PrimaryColor`**：取脚本输出的 `baseColor.hex` 写入。仅用户明确指定主题色时才自行覆盖。
- **Feed 卡顶部标题（`RecommendReasonPrefix` + `RecommendReasonSuffix`）**：先拟定符合 Schema 命名要求的完整标题，再拆分前缀与后缀；改动任一字段时，核对拼接后的用途、语义、长度和格式。例：`生成今日` + `穿搭`。
- **`Button`**：4~6 字引导性动作词。
- **`PlanName`**：使用「场景/业务名 - 核心内容投放计划」格式。

## 背景音乐播放策略

普通兴趣卡只在 `feed/feed-card.json` 配置 BGM：音源放在顶层 `BgMusicUrl`，其余字段放在 `BgmConfig`。新项目显式写入：

```json
"BgmConfig": {
  "auto_play": true,
  "landing_behavior": "pause",
  "bgm_ducking_volume": 0.2
}
```

| 字段 | 宿主如何使用 | 存量缺字段时 |
| --- | --- | --- |
| `auto_play` | Feed 卡取得播放权后是否自动起播；`false` 仍可手动播放。 | 匹配规则的 `policy.bgm.auto_play`，本地兜底 `true`。 |
| `landing_behavior` | 进落地页时，`pause` 暂停正在播放的 BGM，`continue` 沿原进度续播，不主动起播。切页暂停、落地页手动暂停都不记为 Feed 手动暂停。 | 匹配规则的 `policy.bgm.landing_behavior`，本地兜底 `continue`。 |
| `bgm_ducking_volume` | 有内部音频播放时，两端共用的 BGM 音量比例，范围 `[0, 1]`；`0` 静音但进度继续，`1` 音量不变。内部音频结束后恢复原音量。B 端模拟器不模拟压低音量。 | 匹配规则的 `policy.bgm.bgm_ducking_volume`，本地兜底 `0.2`。 |

续改只调整用户要求的策略字段，保留现有音源和未涉及的字段；未要求调整 BGM 的存量项目无需补写 `BgmConfig`。

运行 Feed 校验及两端构建，确认两份产物 `app.json` 的 `meta.bgm` 都包含 SDK 注入的同一音源和 `BgmConfig` 策略。音源缺失或失效时宿主按无 BGM 处理，不影响展示。不要手写产物 `app.json`，也不要在生成项目中自行实现 BGM 播放器。

## 硬性约束

- 只允许生产兴趣卡：`TemplateType=5`、`TemplateStyleType=6`、`DataFetchMode="dynamic"`。任何其他组合都会被 `validate-feed-card.js` 拒绝；不能只凭 `TemplateStyleType` 推断服务域。
- 出现 `opencard/` 子应用时必须同时生成 `card-app/feed/feed-card.json`；反之，`TemplateStyleType=6` 的 `feed-card.json` 必须有对应的 `opencard/` 子应用。校验脚本会强制这条成对性。
- JSON 中不允许出现 Schema 之外的自定义字段（`additionalProperties: false`），不允许伪造价格、补贴、官方背书、销量、评分等信息。
- 不要把多种卡型的字段混写进同一张卡。
- 不要在 JSON 文件里输出注释、Markdown 代码块或代码围栏。

## 常见文案定位

- 修改 Feed 卡顶部标题（字段仍为 `RecommendReasonPrefix` / `RecommendReasonSuffix`）时，因线上是拼接展示，按可见文案 grep 拼接串可能为空；源码定位不到时先直接读 `card-app/feed/feed-card.json`。
- 修改「按钮」「计划名」等外壳文案也在同一文件；卡内文案（自定义卡卡内页面）改动范围以 `opencard.md` 为准，不要越界改到 `opencard/` 子应用外。
