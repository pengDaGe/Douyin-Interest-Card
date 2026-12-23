---
name: microapp-page-lynx
description: 在上游选择 Lynx 时生成或续改抖音小程序主应用页面；应用工坊和 Lynx 能力限制、等价适配及对应工程规范。
---

# Lynx 页面生成

写主应用页面前，固定读取 [Lynx 共享实现规则](../../lynx/shared-rules.md)、`upstream/references/workshop-generation.md`、`capability-handling.md`、`workshop-workflow.md` 和 [常用界面写法](ui-patterns.md) 全文。根据需求与设计逐页确定可用视口、可增长内容、固定区域和末项到达方式；需要连续浏览可能超出视口的内容时，先按 `ui-patterns.md` 确定滚动结构。只应用符合本页条件的规则，结构变化时重新核对；逐页按 `capability-diff.md` 的「能力事实与读取入口」读取涉及维度的采用快照，再应用工坊生成要求与 Taro 适配。

本入口的页面能力与工程规则适用于主应用页面；兴趣卡 Widget 按其现有流程执行，并按涉及能力遵循 Lynx 共享实现规则。已知的抖音小程序能力沿用其平台行为。新工程使用 `init.sh --renderer lynx`（保留业务场景参数），每个新页面显式 `renderType: 'lynx'`。能力命中黑名单时在 Lynx 内适配；不可实现的必需动作说明阻塞。继续当前 renderer，不读取其他 renderer 的生成说明。沿用工程现有 lint、构建、预览和交付入口。

## 主应用能力限制

Canvas 配置与初始化见 [Canvas 接入说明](canvas-compatibility.md)。Canvas V1、map 和实时 camera 取景按工坊禁用项处理。门户展示地址可使用地址卡片，但地图选点提交不能静默替换为地址展示。

## 页面配置与浮层

布局、背景和间距等静态样式使用页面导入的普通 CSS，让 Taro 生成对应页面 TTSS。动态值可保留行内样式。每个自定义导航页面根据顶部背景显式设置页面配置的 `navigationBarTextStyle` 为 `black` 或 `white`。视频浮层用独立点击区域绑定交互，避免不支持的 `pointer-events: none`。

固定比例图片由外层 View 设置宽高、圆角和溢出裁剪，Image 填满容器并使用 `aspectFill`。横向 ScrollView 设置明确高度，内层 View 用普通 CSS 设置 `display: flex`、`flex-direction: row`，子项用 `flex-shrink: 0` 保持宽度。Textarea 随容器填满时使用明确高度或定位容器。

## 播放页

使用 Taro `Video` 时，先按 `upstream/references/component_diff.md` 的 video 条目核对实际要写的每个属性和事件。省略无需求的属性，显式写 `loop={false}` 也算使用该属性。通过视频上下文发送播放/暂停动作，以实际播放、暂停和错误事件更新提示；收藏状态独立于播放状态。

## 新建工程命令

普通小程序：

```bash
bash "${SKILL_DIR}/init.sh" /workspace/project/microapp --renderer lynx
```

兴趣卡落地页使用同一 renderer。将 `$service_domain` 代入原流程确定的服务域（open 或 closed）：

```bash
bash "${SKILL_DIR}/init.sh" /workspace/project/card-app --renderer lynx --with opencard --opencard-service-domain "$service_domain"
```
