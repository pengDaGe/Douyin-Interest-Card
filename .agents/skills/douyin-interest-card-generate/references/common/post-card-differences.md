# 个人页作品差异规范

本文件适用于所有 `cardType=post` 的个人页作品工程，不区分来源——新建时直接按个人页作品形态生成，或由兴趣卡升级而来，都按本文件执行。生成或修改代码前读取工程根目录 `config/card-routing.json`：`cardType` 为 `post` 时，本文件的限制优先于其他 reference 中保留给兴趣卡的允许项。`interest` 或缺少字段沿用历史规范；非法枚举、空值和损坏的 JSON 应报错，不能当作缺省值。

外场新建项目默认直接按个人页作品形态生成：按原流程判定服务域并执行 `init.sh` 初始化后，`config/card-routing.json` 顶层已默认写入 `"cardType": "post"`（若为空模板或尚未写入该字段，则在编写业务代码前在 `config/card-routing.json` 顶层补齐 `"cardType": "post"`，保留其他配置，不写 `isCardTypeUpdating`）。随后直接按本文件实现作品，并在生成 Feed 外壳时准备 BGM。存量未升级兴趣卡普通续改仍沿用历史规范、不自动升级；需要升级已有兴趣卡时按 `${SKILL_DIR}/references/common/upgrade-to-post.md` 执行。形态与 `cardData.serviceDomain` 相互独立；作品身份、创作者归属和宿主展示由平台承接。

## 作品必须有背景音乐

新建、升级和续改作品时，均须检查 `feed/feed-card.json` 顶层的 `BgMusicUrl`，即使本轮不改卡片 UI。已有合规 BGM 原样保留，除非用户明确要求换曲。字段缺失、为空或不合规时，按 `${SKILL_DIR}/references/opencard/feed-card-shell.md` 的「背景音乐」规则生成。

## 落地页不使用底部页面切换导航

个人页作品落地页不采用"底部常驻导航条 + 多个平级一级目的地"的 App 式信息架构；本限制针对交互形态，与实现方式无关：

- 不配置平台 `app.config` 的 `tabBar`（包括 `custom: true`），不调用 `switchTab`、`showTabBar`、`hideTabBar`、`setTabBarItem`、`setTabBarStyle`、角标／红点等 TabBar API，不使用 TabBar 生命周期或 `Navigator openType="switchTab"`。
- 不用 `View` 等普通组件自绘等价的底部导航条。同时满足「固定在屏幕底部、跨栏目常驻、点击后在平级一级目的地之间切换」三个特征的导航，无论用什么组件实现、是否命名为 tabBar，均禁止；不得仅把平台 TabBar 换成自绘底部导航即视为升级完成。
- 不承担页面切换的底部固定业务操作栏（如提交订单、播放控制）不在此限，但不得把一级页面入口放入其中。

多栏目、多页面需求改用以下设计模式承载：

- 顶部标签导航（Top Tabs）：承载平级栏目切换；
- 内容筛选胶囊（Filter Chips）：承载同页内容分类筛选；
- 入口聚合与层级跳转（Hub-and-Spoke）：首页内容流中提供入口，进入二级页面并保留返回；
- 同页状态切换（In-view Switching）：在当前页面内用状态或弹层切换内容。

根据业务保留选中态、页面状态和合理返回行为。自绘底部导航无法被静态规则识别，升级后需在真实作品宿主目视确认底部不存在页面切换导航条。顶部自定义导航、安全区和其他通用页面规范仍按原规则执行。

## OpenCard 交互仅使用点击

- 点击使用 SDK 支持的 `onClick`、`onTap` 及相应 Catch 写法；阻止点击冒泡仍遵循 Taro DSL 事件规则。
- 不使用长按、touch start/end/cancel/move、mouse/pointer、拖拽、滑动、滚轮、双击和右键菜单事件，也不在全局对象或事件总线注册对应监听。按压态不能靠 touch 回调模拟。
- 不使用依赖手势的 `Swiper`、`SwiperItem`、`Slider`、滚动或拖动组件；当前个人页作品检查直接禁用这些组件。轮播改为点击上一项／下一项，数值选择改为点击加减。
- 不开启 `scrollX`、`scrollY` 或 `overflow` / `overflow-x` / `overflow-y: auto/scroll`。内容超出卡位时减少内容或用点击切换局部状态，不接管宿主滑动。
- 生命周期、图片加载、失败处理等非手势回调沿用原有合法能力，不因“只允许点击”一律删除。其余 API、组件和 Lynx CSS 限制继续生效。

上述限制同时适用于 JSX 属性、props 对象／透传、内联及文件样式、导入别名和全局监听。动态计算或复杂封装超出静态检查范围时，需在真实作品宿主验证，不以 H5 能运行作为手势兼容证据。

## OpenCard 跳转能力限制

个人页作品的 OpenCard 不支持以下能力；交互使用点击事件不代表这些跳转可用：

- **`openSchema`**：不调用该 API 打开抖音端内 schema，包括通过 `useCardTaro` 获取的实例调用或业务封装间接调用。
- **`ChannelVideo` 组件跳转**：不依赖该组件打开视频详情或视频播放页。当前 `post` 组件白名单未包含 `ChannelVideo`，不能沿用普通兴趣卡中的组件示例。
- **`navigateToVideoView`**：不使用 `Button openType="navigateToVideoView"` 跳转抖音视频播放页，也不通过普通点击回调封装同一跳转能力。

升级时清理相关调用、组件及依赖它们的跳转入口，避免留下点击无效的交互；不通过全局 `tt`、原生对象透传或其他 schema 绕过限制。这些限制仅针对 `cardType=post` 的 OpenCard，普通兴趣卡和落地页继续遵循各自的能力规范。

## OpenCard 有且仅有一个落地页跳转入口

个人页作品的 OpenCard 页面必须通过按钮提供跳转到落地页的入口，且**同一页面有且仅有一个落地页跳转入口，不能缺失，也不能多于一个**。已有入口时统一复用，不为不同模块或业务状态分别新增；没有卡内入口时必须按本条补齐一个，不得保留无落地页入口的作品卡片。

- 按实际跳转行为计数：无论跳往相同还是不同的落地页，按钮位于顶部、正文还是底部，均合计为页面内的落地页入口，不能同时保留多个。
- `Button`、自绘可点击的 `View`、文字、图标或整块内容，只要点击后会进入落地页，都计入这一数量，不能通过换组件、换文案或封装不同点击回调规避。
- 答题、提交卡内结果、切换卡内状态等不跳转落地页的业务按钮不计入，可按实际玩法保留。

唯一入口按 `${SKILL_DIR}/references/opencard/api.md` 的导航规范，通过 SDK 的 `navigateToMiniProgram` 进入当前工程真实存在的落地页，不使用前述禁用的跳转能力。升级时将多个落地页跳转按钮合并为一个；原卡片没有任何落地页入口时，新增一个统一入口，并检查页面各状态，确认入口唯一且点击有效，避免出现重复入口、点击无效的按钮或入口缺失。

## 两端检查必须使用同一形态

工程的 `eslint.config.mjs` 继续调用现有 SDK 配置工厂，无须新增读取字段的代码。CLI 读取宿主配置后，通过 ESLint 子进程的 `VIBECODING_CARD_TYPE` 传递形态，并校验 SDK 的 `CARD_TYPE_RULES_VERSION`。直接运行 ESLint 时，SDK 根据待检查文件定位所属工程；OpenCard 读取宿主目录的配置，不能借用其他工程的配置。解析器由 CLI 与 SDK 共用，SDK 构建时内置，无须新增运行时依赖。解析过程只读，缺少字段返回 `interest`，不补写。

`pnpm lint`、OpenCard 自身的 lint 及工程内直接执行 ESLint 均使用这些配置。CLI 在路由配置或形态变化后重新全量检查，缓存记录只在检查通过后更新。两端规则仅在 `post` 下启用新增限制，普通兴趣卡仍可按原规范迭代。直接 ESLint 的生效配置随形态变化，重新运行时不会复用另一形态的缓存结果；编辑器常驻 ESLint 服务在修改形态后需重新加载配置。

## 构建产物声明个人页作品

宿主 `config/card-routing.json` 是形态的配置来源。CLI 将其传入 OpenCard 编译进程，SDK 注入 `appConfig.meta.cardType`，编译器最终在个人页作品的 `app.json.meta` 中输出 `"cardType": "post"`。正式构建默认为 `opencard/dist/app.json`，开发预览为 `opencard/dist-tt/app.json`。未升级的兴趣卡保持旧产物格式，不新增该字段。不要直接修改产物或在业务 `src/app.config.ts` 重复维护形态。

OpenCard 业务代码可直接读取编译期全局常量 `CARD_TYPE`，类型为 `'interest' | 'post'`，例如 `CARD_TYPE === 'post'`。它与 `IS_CARD_CLOSED_DOMAIN` 一样由 SDK 构建配置注入，和 `app.json.meta.cardType` 使用同一份形态解析结果；配置缺省时取 `'interest'`，非法值构建失败。不要在业务代码中手动声明、赋值或维护另一份形态配置。

通过 CLI 开发预览入口运行时，形态变化会自动重启 OpenCard 编译及预览；无效 JSON、非法形态或临时删除配置时保留当前运行状态并报告错误。首次更新 CLI、SDK 或编译器依赖后，需要重启一次开发入口才能加载新代码。单独运行底层 `dev:tt` 时需手动重启，正式 build／pack 每次重新读取配置。
