# 兴趣卡背景音乐 PE（仅工具生成路径）

仅在需要调用 `mm_tool_music_*`（或同类）**生产** `BgMusicUrl` 时使用。曲库匹配路径不读本文件。

你不是直接随手写一句 prompt，而是**先读懂需求，再编译一条投喂给音乐工具的 PE**，然后调用工具。

## 与工具参数的分工

| 项 | 怎么处理 |
| --- | --- |
| 风格 / 玩法档位 / BPM / 调性 / 乐器 / 律动 / 时长 / 循环与分档听感 | 写进工具的 `prompt`（本文件的 PE） |
| 无人声 / 纯器乐 | **只**设 `is_instrumental: true`；`lyrics` 留空或不传 |
| `name` | **必填**。短中文曲名，贴卡片主题，例如「夏日抽奖」「云朵」；不要填 URL。缺 `.mp3` 会自动补 |

⛔ **禁止**在 `prompt` 里写「无人声 / 纯器乐 / instrumental only / no vocals / no vocal chops / no spoken word」——无人声由参数控制。硬性禁止项模板里也**不要**带这些句子。

---

## 第一步：理解需求

从用户描述与当前卡片主题里抽出这些信息，缺的自己补，**不要反问用户**：

| 维度 | 说明 |
| --- | --- |
| 使用场景 | 兴趣卡 / 落地页氛围、抽奖玩法、小游戏…… |
| 玩法激烈度 | 用户只是在看，还是在点，还是在被计时追着跑？直接决定 BPM 档位，见《BPM 怎么定》 |
| 情绪 | 欢快、紧张、温暖、悬念、高级感、治愈…… |
| 能量强度 | 低（垫底陪衬）/ 中 / 高（推进感）；兴趣卡默认偏**低～中** |
| 风格倾向 | 品牌调性、参照物、目标人群 |
| 禁区 | 用户明确不要的风格、行业敏感点（母婴不要重鼓点，医疗不要戏谑感等） |

**判断原则：背景音乐垫在内容底下，不抢戏。** 用户说「要有气势」，也要控制在不盖住卡片内容与音效的程度。

**唯一的例外是激烈玩法。** 跑酷、竞速、PK、限时挑战这类，玩家已经进入操作状态，音乐是玩法体验的一部分——按档位表提 BPM，不要一味求慢。

### 信息缺失时的默认值

用户只说「给我做个 BGM」也要能出结果。按表兜底，**不要反问**，不要写「由于信息不足」：

| 缺什么 | 默认取值 |
| --- | --- |
| 场景 | 通用内容页 / 兴趣卡氛围 |
| 玩法档位 | B（轻互动） |
| 情绪 | 中性偏温暖 |
| 能量 | 低到中（宁可平淡，不要吵） |
| 风格 | `lo-fi hip hop` |
| BPM | 76 |
| 调性 | `C major` |
| 时长 | 16 小节 |

用户给了什么就覆盖什么，没给的用上表。

---

## 第二步：编译 PE（写入工具 `prompt`）

### 必须写进 PE 的内容

- **风格 / 流派**：**必须从文末《30 个常用风格速查》里选**。确实没有合适的才自己写（内部记下理由即可）。一条 PE 最多混 2 个流派
- **BPM**：给具体数值，**按《BPM 怎么定》档位来推**，不要拍脑袋
- **调性**：写成 `C major`、`A minor` 这类。明亮积极 → 大调；内敛/悬念/紧张 → 小调；温暖治愈 → `F major` / `D major`；高级冷感 → `A minor` / `E minor`
- **乐器编配**：3–5 件为主，写清主奏和铺底
- **节奏与律动**：A/B/C 档优先 `laid-back groove`、`soft shuffle groove`、`gentle brushed drums`、`no drums, pad-driven`；`steady four-on-the-floor` 会明显提速，只在 C 档需要推进感时用。D 档才用 `driving groove`、`relentless forward drive`、`heavy backbeat`
- **混音质感**：`warm`、`clean`、`airy`、`lo-fi tape saturation`、`wide stereo pad`
- **时长**：**固定 16 小节**，`Duration(秒) = 60 ÷ BPM × 4 × 16`，保留一位小数（例：76 BPM → 50.5；88 BPM → 43.6）。慢速曲 16 小节偏长、或生成模型有时长上限时改用 **8 小节**，不要用非整小节时长。在 PE 里写明目标时长或小节数
- **长度控制**：整段英文 PE 控制在 **400–700 字符**（不含工具参数）

### BPM 怎么定

**总原则：BPM 跟着玩法主题走，默认往舒缓靠；玩法本身激烈、或用户明确要激烈，才往上提。**

第一步，先判断属于哪一档玩法：

| 玩法档位 | 典型场景 | 基准 BPM | 说明 |
| --- | --- | --- | --- |
| **A 静态浏览** | 品牌落地页、图文长页、年报、表单留资、证书/成绩展示 | **60–80** | 用户在读字，音乐只是防止死寂，越淡越好 |
| **B 轻互动（默认档）** | 抽奖转盘、刮刮卡、答题、集卡、翻牌、助力、投票；多数兴趣卡氛围 | **75–95** | 拿不准就选这里 |
| **C 中度玩法** | 消除、合成、放置、模拟经营、养成、拼图 | **90–110** | 要有推进感但会玩很久，快了会烦 |
| **D 激烈玩法** | 跑酷、竞速、躲避、限时挑战、PK、Boss 战、体育竞技 | **110–140** | 玩法高压，音乐慢反而出戏 |

第二步，用户速度诉求只做**一档**微调（不要跨两档）：

- 「燃一点 / 紧张 / 刺激 / 快节奏 / 带感」→ 基准**上沿**，或上浮 8–12 BPM
- 「舒缓 / 安静 / 高级 / 别太吵 / 治愈」→ **下沿**，或下浮 8–12 BPM
- 没说 → 取基准区间的**中下部**

第三步，按档位压听感：

- **A / B / C**：BPM 必须 ≤ 112；超过就回去重选档位
- **D**：可以到 140；**BPM > 120 时必须在 PE 里写 `half-time feel`**（底鼓落 1 和 3、军鼓落 3）
- **D 档以外，BPM > 110 也要写 `half-time feel`**

决定「听起来快不快」的是节奏密度，不是 BPM 数字。A/B/C 档务必显式写 `sparse rhythm`、`long sustained notes`、`no 16th-note hi-hat rolls`。

**两个最常见误判：**

- 「活泼 / 欢快 / 有活力」是色彩和情绪，不是速度；抽奖再活泼也是 B 档，用明亮调性/乐器表达，不要靠提 BPM
- 「游戏」不一律是 D 档；消除/合成/养成是 C；只有被计时、被追赶、有对抗才是 D

**抖音场景底层约束**：用户从信息流点进来。除了 D 档，页面音乐职责是给耳朵降速；手机外放会把快节奏放大成噪。A/B/C 宁可慢半档。D 档相反——撑不住操作节奏会让玩法显得廉价。

### 硬性禁止项（原样附在 PE 末尾，不要改写；已去掉无人声句）

**（1）通用块——每条都要附：**

```
Starts immediately on the downbeat with the main groove already in place.
No fade in, no fade out, no intro build-up, no outro, no ending ritardando.
Ends cleanly on the bar line for a seamless loop.
Consistent energy throughout, no drops, no breakdowns, no risers, no impact hits,
no sudden dynamic jumps, no long silence, no dramatic stops.
```

**（2）分档块——按玩法档位二选一，接在通用块后面（不要两段都写）：**

A / B / C 档用这段压密度：

```
Relaxed unhurried pace, sparse rhythmic density, long sustained notes,
no 16th-note hi-hat rolls, no fast arpeggios, no double-time sections.
```

D 档用这段——要「持续高压」，不是忽高忽低：

```
Sustained intensity from bar one, energy stays flat across the whole loop,
driving but controlled, no tempo changes, no double-time sections.
```

**高能风格额外注意。** `epic trailer`、`sports anthem`、`cinematic orchestral`、`drum and bass` 选它们时务必用 **D 档那段**（或玩法本身就是 D），把「燃」做成水平线而不是上坡。

### 语言

主 PE **用英文写**，不要把中文混进 PE 正文。

### 风格标签写法

```
主流派, 情绪词, 主奏乐器, 制作质感
例：lo-fi hip hop, mellow, warm rhodes piano, vinyl crackle
```

- 2–4 个标签最好，超过 5 个易糊
- 流派最多 2 个
- 乐器只点主奏

选不出来时按序退：**不确定情绪 → `lo-fi hip hop`；不确定行业 → `corporate inspirational`；不确定要不要有鼓 → `ambient`。**

---

## 第三步：调用工具

1. 内部完成需求理解与自检（可记下玩法档位与 BPM 理由，不必对用户念长文）
2. 将编译好的 **单段英文 PE** 作为 `prompt`
3. `is_instrumental: true`，`lyrics` 留空或不传
4. **必填** `name`：短中文曲名，贴卡片主题（如「夏日抽奖」）
5. 取返回真实 https URL 写入 `feed/feed-card.json` 的 `BgMusicUrl`

### 输出前自检（有一条不过就重写 PE）

- [ ] 已判断玩法档位（A/B/C/D），并明确 BPM 取值理由
- [ ] BPM 在该档位基准区间内，微调不超过一档
- [ ] A/B/C 档 BPM ≤ 112；判成 D 的，玩法确实是跑酷/竞速/对战/限时，不是「用户说了句活泼」
- [ ] D 档 BPM > 120，或其他档 BPM > 110 的，已写 `half-time feel`
- [ ] 附录里带 ⚠️ 的风格，已按备注降速或换成替代风格（D 档可按备注用原速）
- [ ] 风格来自附录表，且不超过 2 个流派
- [ ] 通用禁止块原样附上（本文件模板，无无人声句）
- [ ] 分档块选对了：A/B/C 用压密度，D 用 sustained intensity，没有两段都写
- [ ] 时长按 `60 ÷ BPM × 4 × 16`（或 8 小节）算过
- [ ] 乐器 3–5 件，没有堆砌
- [ ] PE 通篇英文，无中文混入
- [ ] 全文没有 fade / intro / outro / build / drop 的肯定用法
- [ ] 长度 400–700 字符
- [ ] 调用时 `is_instrumental: true`，且 PE 未写无人声
- [ ] 调用时带了 `name`（短中文曲名，不是 URL）
- [ ] A/B/C：代入「刚从抖音信息流点进来」，这段是松下来的，不是继续轰
- [ ] D：撑得住操作节奏，不会让玩法显得廉价

---

## PE 示例（仅 `prompt`；均配 `is_instrumental: true`）

### 夏日饮品抽奖，活泼一点（B 档，88 BPM）

```
Relaxed tropical house background loop, 88 BPM, F major, bright and refreshing summer
mood. Instrumentation: plucky marimba lead, soft electric piano chords, light shaker
percussion, mellow sub bass, gentle steel-drum accents. Laid-back groove with a soft
swing, sparse rhythmic density, clean and airy mix, wide stereo, moderate dynamics that
sit underneath UI sound effects. Target length 16 bars (about 43.6 seconds).
Starts immediately on the downbeat with the main groove already in place.
No fade in, no fade out, no intro build-up, no outro, no ending ritardando.
Ends cleanly on the bar line for a seamless loop.
Consistent energy throughout, no drops, no breakdowns, no risers, no impact hits,
no sudden dynamic jumps, no long silence, no dramatic stops.
Relaxed unhurried pace, sparse rhythmic density, long sustained notes,
no 16th-note hi-hat rolls, no fast arpeggios, no double-time sections.
```

### 企业年报页，稳重别吵（A 档，78 BPM）

```
Calm corporate inspirational background loop, 78 BPM, C major, composed and trustworthy
mood. Instrumentation: soft felt piano, sustained warm string pad, subtle plucked guitar
motif, light rim-click percussion, gentle upright bass. Even unhurried pulse, long
sustained chords, restrained arrangement, clean modern mix with plenty of headroom.
Target length 16 bars (about 49.2 seconds).
Starts immediately on the downbeat with the main groove already in place.
No fade in, no fade out, no intro build-up, no outro, no ending ritardando.
Ends cleanly on the bar line for a seamless loop.
Consistent energy throughout, no drops, no breakdowns, no risers, no impact hits,
no sudden dynamic jumps, no long silence, no dramatic stops.
Relaxed unhurried pace, sparse rhythmic density, long sustained notes,
no 16th-note hi-hat rolls, no fast arpeggios, no double-time sections.
```

### 像素躲避小游戏，紧张刺激（D 档，132 + half-time）

```
Driving chiptune background loop, 132 BPM with a half-time feel, A minor, tense and
adrenaline-fueled arcade mood. Instrumentation: square-wave lead motif, pulse-wave
counter melody, punchy triangle bass, crunchy noise-channel drums. Relentless forward
drive with a heavy backbeat, tight retro 8-bit mix, compressed and forward.
Target length 16 bars (about 29.1 seconds).
Starts immediately on the downbeat with the main groove already in place.
No fade in, no fade out, no intro build-up, no outro, no ending ritardando.
Ends cleanly on the bar line for a seamless loop.
Consistent energy throughout, no drops, no breakdowns, no risers, no impact hits,
no sudden dynamic jumps, no long silence, no dramatic stops.
Sustained intensity from bar one, energy stays flat across the whole loop,
driving but controlled, no tempo changes, no double-time sections.
```

---

## 附录：30 个常用风格速查

表内 BPM 按 **A/B/C 档**标，已比流派通用速度慢一截。

带 ⚠️ 的风格本身就快：A/B/C 必须按备注降速、加 `half-time feel` 或换替代风格；**D 档激烈玩法这些反而是首选**，可用流派原生速度，并配好 half-time 与 D 档禁止项。

### A. 氛围垫底

| 风格标签 | 听感 | 什么时候选 | BPM |
| --- | --- | --- | --- |
| `ambient` | 无鼓无律动，铺底与空间感 | 品牌形象页、加载页、专注读字 | 55–70 |
| `lo-fi hip hop` | 松垮鼓组 + 温暖钢琴 + 黑胶噪点 | 拿不准时的默认，年轻向内容页 | 70–82 |
| `chillhop` | Lo-fi 清爽版，鼓点更干净 | 略需推进但仍克制 | 76–86 |
| `neo-classical piano` | 钢琴或钢琴+弦乐垫 | 高客单、医疗健康、公益、情感叙事 | 58–74 |
| `dark ambient` | 低频嗡鸣 + 不谐和 | 悬疑、倒计时压迫、解谜探索 | 55–72 |

### B. 轻快日常

| 风格标签 | 听感 | 什么时候选 | BPM |
| --- | --- | --- | --- |
| `corporate inspirational` | pluck + 弦乐 + 稳定鼓点 | 产品介绍、B 端、年报 | 86–100 |
| `acoustic folk` | 木吉他扫弦 + 手拍 | 亲子、食品、生活方式 | 80–94 |
| `bossa nova` | 尼龙吉他切分 + 轻沙锤 | 咖啡、餐饮、旅行、松弛感 | 86–102（半速听感 43–51） |
| `smooth jazz` | 萨克斯或电钢 | 高端零售、酒店、夜间、成熟客群 | 72–88 |
| `playful cartoon` | 木琴、拨弦贝斯、俏皮打击 | 儿童向、萌系、轻松玩法 | 90–106 |

### C. 电子科技

| 风格标签 | 听感 | 什么时候选 | BPM |
| --- | --- | --- | --- |
| `synthwave` / `retrowave` | 80s 合成器 + 门限混响鼓 | 科技、赛博、复古游戏 | 86–102 |
| `future bass` | supersaw，甜且亮 | 年轻活动、抽奖、开箱 | A/B/C ⚠️ 必须 half-time 压到听感 64–70；D 档可 128–140 |
| `deep house` | 四踩 + 温暖 bass | 长页面持续律动 | A/B/C ⚠️ 写 `laid-back deep house` 并避免密集 hi-hat；D 可到 124 |
| `tropical house` | 排笛/马林巴 + 松弛四踩 | 饮品、旅游、夏季 | 92–105 |
| `minimal techno` | 极简鼓机与低频 | 数据大屏、极客工具 | A/B/C ⚠️ 必须 half-time；D 可到 130 |

### D. 游戏玩法

| 风格标签 | 听感 | 什么时候选 | BPM |
| --- | --- | --- | --- |
| `chiptune` / `8-bit` | 方波三角波 | 像素风、怀旧梗 | 96–110，别用 16 分音符琶音 |
| `orchestral adventure` | 木管 + 弦乐推进 | 闯关、寻宝、集卡 | 84–102 |
| `drum and bass` | 碎拍 + 滚动低音 | 跑酷、竞速、限时挑战 | A/B/C 禁用，改 `liquid drum and bass` 170 + half-time；**D 档最优解** 165–175 |
| `trap beat` | 808 + hi-hat 滚奏 | 潮流、球鞋、说唱调性 | A/B/C ⚠️ 必须 half-time（听感 64–70）；D 可原速 |
| `sports anthem` | 军鼓 + 铜管 | 赛事、榜单、PK | A/B/C 96–112 封顶；D 档 PK/结算可到 130 |

### E. 情绪叙事

| 风格标签 | 听感 | 什么时候选 | BPM |
| --- | --- | --- | --- |
| `cinematic orchestral` | 管弦编制 | 品牌故事、周年回顾 | 72–92 |
| `epic trailer` | 打击乐 + 铜管压迫感 | 预热、倒计时；须压平起伏 | 78–98 |
| `indie rock` | 失真吉他 + 真鼓 | 年轻潮流、运动品牌 | 92–110 |
| `blues` | slide + 摇摆 | 复古、手工艺、男性向 | 66–86 |
| `country americana` | 班卓 + 木吉他 + 口琴 | 户外、越野、美式 | 80–98 |

### F. 地域风情

| 风格标签 | 听感 | 什么时候选 | BPM |
| --- | --- | --- | --- |
| `chinese traditional` / `guofeng` | 古筝笛琵琶 + 现代节奏 | 国潮、节日、文旅 | 66–90 |
| `anime opening` / `j-pop instrumental` | 明亮和弦 + 密集编曲 | 二次元、动漫联名 | A/B/C 改用 `anime ballad` 84–106；D 可用原生 130–160 |
| `city pop` | 日式都市电钢 + funky 贝斯 | 复古时尚、夜景 | 90–105 |
| `reggaeton` / `latin pop` | Dembow + 拉丁打击 | 夏日派对、球赛 | 86–95（半速听感 43–48） |
| `reggae dub` | 反拍吉他 + 深混响 | 沙滩、冲浪意象 | 66–84 |
