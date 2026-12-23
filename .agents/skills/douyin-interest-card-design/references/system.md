# System

颜色、字号、间距、圆角、字体样式、icon、落地页视觉。共享 token 名保持稳定，主题值按下文契约成套定义；独立业务语义需要局部变量时明确用途，不另造一套共享 token。组件里的具体映射优先于「常见约定」，但不覆盖实际可读性与容器适配要求。

OpenCard widget 根色见 `widget.md`，不要用落地页浅色规则套 widget。

---

## 通用质量原则

- **首版质量**：首版即为完整设计，不默认先交 emoji 占位版再等用户要求美化。默认禁止用 emoji 充当主体视觉、角色、道具、功能图标或插画占位；只有用户明确要求 emoji 风格或内容本身是表情时例外。图标采用适配的图标资产，角色/插画采用匹配设计的实际素材；不得换成单字徽章或粗糙几何拼形规避此要求。
- **设计感来自整体关系**：先确定当前状态的视觉主角，再围绕它协调构图、字阶、疏密、留白、素材尺度与状态反馈。具象对象或场景承载体验时，默认使用与当前内容一致的真实图片素材，缺少则生产并观察后交接；无图资格统一按 [visual-assets.md](visual-assets.md) 的封闭条件判断，不另设“纯工具”或“轻决策”豁免。不能仅声明“文字是主角”就免除素材需求，实际画面须形成足够清楚的视觉焦点。避免标题、图片、结果、按钮等权重居中堆叠，不以大图数量、满屏渐变、每块套卡或增加无关装饰代替设计。
- 同一状态内，相同语义只展示一次；跨状态或卡页重复时，只保留理解当前任务和承接前序结果所必需的内容。不要自行增加用户未要求且不参与体验闭环的功能、信息或装饰。
- 页面可以承载多个功能，但须用位置、字号、颜色和留白区分核心内容、主要操作与辅助信息，避免多个区域同时争夺注意力。
- 按玩法组织进入、操作、反馈、完成或下一状态；不要求所有信息在同一状态同时出现，也不得以控制信息密度为由删除用户要求的功能。
- 风格表达不得降低文字可读性、操作辨识度或布局稳定性。发生冲突时，依次保证玩法成立、交互清晰、内容可读，再补充风格表达。

### 构图与视觉主次

- 先建立主体、说明和操作的阅读顺序，再选 Layout / Component。用尺度、对齐和分组形成主次，不把每块内容都放进同等醒目的面板。居中适合单一焦点，但不是所有内容的默认排列方式。
- 相关图文和反馈保持靠近，组间留白用于分层。主体过小、内容缩成一团而组外大片空置时，先调整主体尺度或图文组合；不要先加文案、标签、按钮或点缀来填空。留白不设固定占比，饱满也不等于铺满。
- 配色服务于视觉层级：主体与主要操作清楚，次级表面退后。大胆可以来自色彩对比、材质或构图，不要求所有区域同时高饱和、高对比。
- 卡片与落地页共享主体特征、字体角色和色彩关系，不复制同一布局。落地页按内容阅读顺序展开，不用空高首屏把实际内容推到下方。

## 视觉方向与配色

用户明确指定的视觉要求、参考对象和已有品牌设计系统优先。未指定风格时，从题材、氛围和核心体验出发，为项目选择契合内容的鲜明视觉方向；现代产品 UI 只是可选方向，不是所有项目的默认答案。兴趣卡和落地页共用审美方向与配色体系，分别按卡片槽位和落地页内容组织布局。

1. 在已有品牌或设计系统之外做设计时，参考业界同题材优秀视觉与交互产品，了解同类产品如何组织信息、呈现内容和处理交互；参考获取遵循 [visual-assets.md](visual-assets.md)，不可凭记忆声称已查看。
2. **Pick an extreme.** Brutally minimal, maximalist chaos, retro-futuristic, organic/natural, luxury/refined, playful/toy-like, editorial/magazine, brutalist/raw, art deco/geometric, soft/pastel, industrial/utilitarian. Use these for inspiration and choose a direction true to the product. **Choose a clear conceptual direction and execute it with precision.** Bold maximalism and refined minimalism both work. The key is intentionality, not intensity.
3. 遵循共享 UI/UX 设计规范，并按涉及的端适配信息层级、布局和交互状态。
4. 提取项目的设计核心关键词，用它们指导构图、字体、图像和界面反馈。
5. 根据应用类型和主题确定主色、强调色与语义色，保持各组件和两端一致。允许鲜明、大胆的配色，也允许克制柔和的配色，不强制高饱和或单一强调色；按共享 token 和可读性约束成套配置。
6. 在 `DESIGN.md` 记录审美方向、核心关键词、主色调和卡片与落地页各自的布局、组件及状态方案。

### 选择大胆的美学方向

用以下四点检查设计和交付效果：

- **Production-grade and functional**（生产级且功能齐全）
- **Visually striking and memorable**（视觉效果惊艳，令人难忘）
- **Cohesive with a clear aesthetic point-of-view**（整体一致，审美观点清晰）
- **Meticulously refined in every detail**（每个细节都经过精心打磨）

实际运行未验证时如实标注，不以设计意图代替验收。

## Color

强度：950 最高强调 → 400 以下用于边框/背景。优先 Semantic，不要直接拿 Primitive 当组件色。

| Name | Value |
| --- | --- |
| neutral.950 | `rgba(255,255,255,1.00)` |
| neutral.900 | `rgba(255,255,255,0.75)` |
| neutral.800 | `rgba(255,255,255,0.60)` |
| neutral.700 | `rgba(255,255,255,0.50)` |
| neutral.600 | `rgba(255,255,255,0.45)` |
| neutral.500 | `rgba(255,255,255,0.34)` |
| neutral.450 | `rgba(255,255,255,0.20)` |
| neutral.400 | `rgba(255,255,255,0.15)` |
| neutral.300 | `rgba(255,255,255,0.12)` |
| neutral.200 | `rgba(255,255,255,0.08)` |
| neutral.100 | `rgba(255,255,255,0.06)` |
| neutral.050 | `rgba(255,255,255,0.03)` |
| red.950 / 800 / 300 | `rgba(254,44,85, 1.00 / 0.60 / 0.12)` |
| yellow.950 / 300 | `rgba(250,206,21, 1.00 / 0.12)` |
| blue.950 / 300 | `rgba(0,135,255, 1.00 / 0.12)` |
| green.950 / 300 | `rgba(19,193,90, 1.00 / 0.12)` |
| dark.950 / 900 / 800 / 500 | `rgba(22,24,35, 1.00 / 0.75 / 0.60 / 0.34)` |

| Semantic | Value | 用法 |
| --- | --- | --- |
| TextPrimary | neutral.950 | 标题、强调、按钮文字 |
| TextSecondary | neutral.900 | 正文 |
| TextTertiary | neutral.800 | 次要正文 |
| TextTertiary2 / 3 | neutral.700 / 600 | 预留 |
| TextQuaternary | neutral.500 | 装饰、未选中 |
| TextDisabled | neutral.450 | 置灰 |
| TextInversePrimary | dark.950 | 浅底上的文字 |
| TextInverseDisabled | dark.500 | 浅底上的置灰 |
| LinePrimary / Default / Subtle | neutral.500 / 300 / 200 | 强调 / 默认 / 弱边框 |
| BgPrimary / Default / Subtle | neutral.400 / 200 / 100 | 内部强背景 / 默认容器 / 弱背景 |
| StatusWarning / Success / Info / Error | yellow.950 / green.950 / blue.950 / red.950 | 状态 |

落地页浅色文字用 Inverse / `dark.*`。

## Type

禁止 WebFont。正文 `font.system`（iOS PingFang SC / Android 厂商默认），数字 `font.numeric`（DIN Alternate），强调标题 `font.brand`（DouYin Sans）。

| Name | Size / LH | 常见 |
| --- | --- | --- |
| text.2xs … xs | `0.625rem`/`0.875rem`，`0.6875rem`/`0.9375rem` | |
| text.sm / md / lg / xl | `0.75rem`/`1.0625rem`，`0.8125rem`/`1.125rem`，`0.875rem`/`1.25rem`，`0.9375rem`/`1.3125rem` | 辅助 / 正文 |
| text.2xl / 3xl | `1rem`/`1.375rem`，`1.0625rem`/`1.5rem` | 标题 |
| text.4xl / 5xl | `1.25rem`/`1.75rem`，`1.5rem`/`2.125rem` | Hero |
| text.6xl / 7xl | `2rem`/`2.8125rem`，`2.5rem`/`3.5rem` | |

字重：`font.regular` 400 正文；`medium` 500 标题；`semibold` 600 Hero；`bold` 700 预留。

自由文本按下表选择设计字阶；rem 是设计表示，OpenCard 实现按当前渲染规范转换，默认 1rem = 16px，已有 px 不重复转换。组件字阶是参考，不以写死字号阻止按实际视觉层级适配：

| Name | Size | rem / LH | Weight | Family | Color |
| --- | --- | --- | --- | --- | --- |
| title | text.3xl | `1.0625rem`/`1.5rem` | medium | system | TextPrimary |
| subtitle | text.md | `0.8125rem`/`1.125rem` | regular | system | TextTertiary |
| body-primary | text.lg | `0.875rem`/`1.25rem` | regular | system | TextSecondary |
| body-secondary | text.md | `0.8125rem`/`1.125rem` | regular | system | TextTertiary |
| body-tertiary | text.sm | `0.75rem`/`1.0625rem` | regular | system | TextTertiary |
| caption | text.sm | `0.75rem`/`1.0625rem` | regular | system | TextQuaternary |
| hero-title | text.4xl | `1.25rem`/`1.75rem` | semibold | brand | TextPrimary |
| metric-value | — | `2.5rem`/`2.25rem` | bold | numeric | TextPrimary |
| status-message | — | `1rem`/`1.5rem` | medium | system | TextSecondary |

普通标题默认 `title`；当前结果或内容标题承担唯一视觉焦点时可用 `hero-title`，无需用户另提美化要求，但不能把所有标题和正文一并抬高。`emphasis`：subtitle/body 局部词，字号字族不变，字重 medium、色 TextPrimary。主操作与分页按钮用 `text.2xl`（`1rem`/`1.375rem` medium）。

兴趣卡设计需协调 `feed-card.json` 外壳与 `opencard/` 卡内首屏：主题、文案和视觉层级保持一致，避免重复标题或信息冲突。例如外壳已经展示标题时，卡内不要再写一次相同标题。

### OpenCard 字体应用

布局、单位见 `widget.md`。内容和选项用 `body-primary`；核心数值用 `metric-value`。禁止再整体抬一档。

- Loading / Empty / Error 主文案用 `status-message`，不是 caption。Error 原因才用 `caption`；重试按钮用主操作。
- 连续内容：分类/上下文 `caption` → 内容主标题 `hero-title`（仅这一处可升）→ 正文 `body-primary`。集合标题、作者、日期、页码仍按基准字阶；作者用 `subtitle`。
- 分页：上一页/下一页 `text.2xl medium`；页码/圆点 `caption`。不要叠多组进度。

落地页仍按上表默认值。

## Space / Radius

标题～正文 `spacing.lg`；组件间距 `spacing.2xl`（OpenCard 组件级纵向空隙的 CSS 见 `widget.md`）。Card `radius.lg`；Button `radius.xl`；Avatar `radius.full`。

| spacing | none 0 / xs `0.125rem` / sm `0.25rem` / md `0.375rem` / lg `0.5rem` / xl `0.75rem` / 2xl `1rem` / 3xl `1.25rem` / 4xl `1.5rem` |
| radius | none 0 / xs `0.125rem` / sm `0.25rem` / md `0.375rem` / lg `0.5rem` / xl `0.75rem` / 2xl `1rem` / full `999px` |

`radius.full` 不缩放。`.widget-root` 圆角用字面量 `12px`，不引用 `radius.xl`。落地页间距/圆角用 `rem`；OpenCard 单位与容器预算遵循 `widget.md`，不能假定 `vh`/`vw` 相对卡内框。设计字阶与实现 CSS 单位按上文区分。

## Icon

按目标端选用合法图标能力，不要无故自绘或用 emoji 充当功能图标：
- **OpenCard**：遵循实现 skill 的组件与渲染规范，不在 OpenCard 代码或 CSS 中直接引用 `.svg` 文件、SVG data URI 或 `<Svg>`；需要图标时转为 PNG / WebP 等位图资源经 `Image` 使用，或用清晰文案与原生控件表达。
- **落地页（MicroApp）**：优先复用工程图标库（如 `@open-dy/lucide-taro`）或与主题一致的位图图标。

图标默认跟随所在位置文字色；常见尺寸 `12px` 辅助 / **`16px` 默认** / `20px` / `24px`。

## OpenCard CSS 变量

写入 `opencard/src/app.css`（工程侧：只有这个文件允许 `:root`）。以下值是无明确主题时的深色背景 fallback，不是固定视觉模板。设计时先根据主题和宿主背景确定面板材质，再成套改写语义 token；允许实色、半透明、纸张感或高对比面板，不默认套玻璃拟态。落地页不要直接套这组 OpenCard token。单位见 `widget.md`。

```css
page,
view,
text,
button,
image {
  box-sizing: border-box;
}

:root {
  font-size: 16px !important;
  --text-primary: rgba(255,255,255,1);
  --text-secondary: rgba(255,255,255,0.75);
  --text-tertiary: rgba(255,255,255,0.6);
  --text-quaternary: rgba(255,255,255,0.34);
  --text-disabled: rgba(255,255,255,0.2);
  --text-inverse: rgba(22,24,35,1);
  --line-primary: rgba(255,255,255,0.34);
  --line-default: rgba(255,255,255,0.12);
  --line-subtle: rgba(255,255,255,0.08);
  --bg-primary: rgba(255,255,255,0.15);
  --bg-default: rgba(255,255,255,0.08);
  --bg-subtle: rgba(255,255,255,0.06);
  --item-bg: var(--bg-subtle);
  --item-border: var(--line-default);
  --item-text: var(--text-primary);
  --item-selected-bg: var(--bg-primary);
  --item-selected-border: var(--line-primary);
  --item-selected-text: var(--text-primary);
  --result-bg: rgba(7,16,24,0.56);
  --result-border: var(--line-default);
  --status-warning: rgba(250,206,21,1);
  --status-success: rgba(19,193,90,1);
  --status-info: rgba(0,135,255,1);
  --status-error: rgba(254,44,85,1);
  --status-success-bg: rgba(19,193,90,0.18);
  --status-success-border: rgba(19,193,90,0.68);
  --status-error-bg: rgba(254,44,85,0.18);
  --status-error-border: rgba(254,44,85,0.68);
  --widget-bg: var(--bg-default);
  --widget-border: var(--line-subtle);
  --widget-shadow: 0 6.4vh 14.9vh rgba(0,0,0,0.35);
  --cta-bg: var(--text-primary);
  --cta-fg: var(--text-inverse);
  --space-sm: 0.25rem;
  --space-lg: 0.5rem;
  --space-xl: 0.75rem;
  --space-2xl: 1rem;
  --radius-lg: 0.5rem;
  --radius-xl: 0.75rem;  /* 非底板；.widget-root 用 12px */
  --radius-full: 999px;
}
```

### OpenCard 主题 token 契约

`DESIGN.md` 先写面板材质及其与 `CardBackgroundUrl` 的关系，再给出下列完整 token。模型可按主题自行配色，不从固定主题预设中机械挑选：

| 分组 | 必填 token | 作用 |
| --- | --- | --- |
| 根面板 | `--widget-bg` / `--widget-border` / `--widget-shadow` | 底板填充、1px 边界、阴影；底板不能完全透明，阴影可为 `none` |
| 文字 | `--text-primary` / `--text-secondary` / `--text-tertiary` / `--text-disabled` / `--text-inverse` | 主次信息、禁用态、反色文字 |
| 内部表面 | `--bg-primary` / `--bg-default` / `--bg-subtle` | 选项、结果区、弱分组；不要求透明，也不要求每层都出现 |
| 分隔 | `--line-primary` / `--line-default` / `--line-subtle` | 选中、默认、弱边界 |
| 交互项 | `--item-bg` / `--item-border` / `--item-text` | 选项、牌格、投票项的默认状态；边框可为 `transparent` |
| 选中项 | `--item-selected-bg` / `--item-selected-border` / `--item-selected-text` | 选中或翻开反馈；边框可为 `transparent`，不强制描边 |
| 结果区 | `--result-bg` / `--result-border` | 解析、结果或重点说明；可与默认项采用不同材质 |
| 主操作 | `--cta-bg` / `--cta-fg` | 主 CTA 与其文字 |
| 状态 | `--status-warning` / `--status-success` / `--status-info` / `--status-error`，以及 success/error 的 `-bg` / `-border` | 真实状态的文字、填充与边界；边界可透明 |

- token 表达语义，不表达某个组件名；业务组件优先消费这些 token，确有独立语义时才增加局部变量。
- 颜色必须作为一组设计：改成浅色或实色面板时，同时调整文字、内部表面、边界、CTA 和状态色，不能只覆盖 `--widget-bg`。
- Layout / Component 只消费状态语义，不决定材质。默认项、选中项和结果区不应全部使用同一种透明白；选中反馈从填充、文字、图形标记、边界、尺度中选 1–2 个适合主题的通道，不固定为彩色描边。
- token 交付前用实际组合检查可读性：正文与所属表面、CTA 文字与 CTA 背景、选中项文字与选中背景均须清晰；不能只看单个色值。禁用态可降低强调但仍可辨，success / error 不能只靠红绿色区分，需同时有文案、图形标记或状态位置。
- 面板与宿主背景应有可辨边界，但不要求靠透明度建立层级。主题本身需要厚重、平面、复古或纸质感时，优先使用匹配的实色或纹理色关系。
- `DESIGN.md` 记录最终值和用途；实现侧按值写入 `app.css`，不要再次自行“美化”成半透明白。

---

## 落地页视觉

先按视觉来源判定：用户明确风格/参考作品 → 当前已确认的跨页视觉方向 → 主题与核心体验所需的美术语言。经典游戏、绘本、角色收集等明确依赖美术的主题，不要求用户再说“有设计感”才启动素材与风格设计；独立普通工具页不因此强加装饰。双面产物的落地页必须承接卡片的美术语言，不能自动重置为白底后台风。具体方向和取舍写入 DESIGN.md，仍保留本文件的 token、字体与可读性约束。

没有指定视觉风格时，按「视觉方向与配色」主动选择契合内容的主题；现代产品 UI、浅色背景与单一强调色仅在适合时使用。通过字阶、对齐、分隔与表面关系建立层级，不以堆叠 Card 代替设计。

落地页是**页面**，不是卡片集合。不要套用 widget 的根色、槽内 `vh`/`vw`、禁止纵向滚动。只写本次真实区块，不预设 AI Analysis / CTA。主内容左对齐。列表可扫描，不要每条一张强对比卡。

适合 Card：独立可点对象、操作边界、要从底衬出来的信息组、空态/表单。不要 Card：页标题、说明、可裸排数字、搜索/筛选、section 标题。禁止卡片套卡片、每块一张卡、每块一层底色。同页主容器最多 1～2 种样式。

若用卡片容器：宽 `screen-16×2`，左右页边 16，圆角 `radius.xl`，无描边，同级间距 12。不用于弹窗/浮层。

不默认套大面积蓝紫渐变、每块阴影、玻璃拟态或营销 Landing Hero；主题确需相应材质时保持层级清楚，不用空高首屏挤走实际内容。多个颜色可用于内容或语义区分，避免多个同权重强调色争夺焦点。默认无阴影。圆角同层级一致。

导航栏中间区给官方关注组件，不要放标题。二级或详情落地页顶部已有宿主原生返回箭头（`<`）时，内容区顶部不要再自绘重复的返回箭头按钮（如需强调返回，可复用原生返回或在页面底部放明确文案的返回按钮）。默认把导航避让区、标题区和首屏核心内容作为连续视觉面，不要仅为承载标题创建高对比整宽头部；代码分区不构成更换页面背景的理由，内容 Card 仍可用局部底色建立层级。只有用户明确要求独立封面或首屏主视觉，或内容结构确有独立头部语义时才分区，并用留白、渐变、圆角衔接或内容跨区关系形成有意的过渡，避免生硬色块切割。首屏背景可以是浅色、深色、图片或渐变，导航前景色按避让区背后的实际明暗选择。设计时按一屏内容区估，不要把容器当 `100vh`。
