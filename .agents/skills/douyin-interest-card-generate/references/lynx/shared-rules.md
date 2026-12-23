# Lynx 共享实现规则

本文件维护 Lynx 渲染场景的共享实现与验证规则。Lynx 主应用页面与 Feed Card 涉及相关能力时，均须遵循本文对应规则。组件/API 白名单、编译注册、宿主手势、页面生命周期与产品限制取调用入口及其采用的能力文档。共享规则不开放额外能力，也不替代服务域、数据授权和资源开通流程。

## 实现与运行的边界

- 写组件前核对当前工程依赖的公开导出、属性、事件和注册方式。JSX、类型与构建通过分别只说明对应阶段成立；涉及原生行为时，按实际目标端的节点、事件或操作结果判断。

## 输入框光标位置

使用场景：页面提供操作入口，让用户在输入框的指定位置继续编辑，或选中已有文字的一段进行替换。用户直接点击输入框并手动移动光标时，由原生输入框处理。

预期写法：

- 根据当前输入值计算目标位置，将光标或选区与聚焦作为同一次定位请求管理。定位单个光标使用 `cursor`，选中文字使用 `selectionStart`、`selectionEnd`，一次请求只使用对应的一种方式。
- 输入框尚未聚焦时，准备好目标位置后随 `focus` 请求一起提交。通过 `onFocus`、`onBlur` 记录真实焦点状态；`focus` 属性表示请求状态，不能代替真实焦点，也不将首次位置设置仅放在 `onFocus` 中。
- 输入框已聚焦时，按当前入口支持的位置更新方式重新应用目标范围；即使目标值与上次相同，也要让原生输入框收到有效的定位更新。对于只在聚焦时应用位置的入口，保留本次请求，通过允许的方式失焦，收到 `onBlur` 并提交失焦状态后，再携带目标位置请求聚焦。受控失焦保留待执行请求，用户正常离开输入框或组件卸载时取消请求。
- 只处理明确发起的定位请求，普通聚焦保留用户手动放置的光标。编辑期间保持同一个 `Input` 和外层节点，不用焦点或选区状态更换它们的 `key`。输入值由真实输入事件更新，选中替换交给原生输入框完成。

结构示例：`requestSelection` 按上述焦点分支提交定位，`handleFocus`、`handleBlur` 维护真实焦点及待执行请求。组件与事件使用当前入口允许的公开能力。

```tsx
<Input
  value={value}
  focus={position.focus}
  selectionStart={position.start}
  selectionEnd={position.end}
  onInput={event => setValue(event.detail.value)}
  onFocus={handleFocus}
  onBlur={handleBlur}
/>
<Button onClick={() => requestSelection(2, 4)}>选中中间两位</Button>
```

验证场景示例：输入值为 `abcdef`，点击操作后选中 `cd`，通过键盘输入 `XY` 得到 `abXYef`；再次点击同一操作，输入 `12` 得到 `ab12ef`。同时检查手动移动光标后的重新定位，以及正常失焦后再次定位。使用真实按键验证选区与替换结果，整段填值不能代替该检查；涉及重新聚焦时，一并检查键盘收放和输入框是否仍可操作。PC 预览与目标端结果按实际执行范围分别记录。

## 滚动实现与验证

- 普通 `View` 的 `overflow` 用于裁剪内容；手指滚动使用当前入口允许且已接通的组件，不用 `overflow: scroll` 作为滚动容器。需要滚动时选择当前入口允许且已接通的滚动组件，明确方向、滚动开关、受约束的视口和溢出内容。自由滚动、逐项吸附、分页和固定快捷入口有不同语义，替换须保留用户明确要求。
- 滑动无效时分别检查组件与子树是否存在、尺寸与方向、实际事件链、业务状态和宿主是否切页。只有证据指向手势竞争时才检查当前链路支持的区域隔离属性；不全局套用某个宿主的属性或参数。
- 已有可用实现沿用实际组件与布局，不为统一规则重写正常页面。按本轮涉及区域验证首尾、反向移动、选择保持和拖动不误选，并观察宿主是否意外切页/返回；PC 鼠标或滚轮可用不能代替目标端触屏证据。缺少允许且可行的路径时说明受限动作，不生成白名单外组件、自写 move 手势或删减必需内容来凑通过。
- 涉及滚动定位时，验证实际内容位移与目标边界；索引变化或“已跳转”提示不能证明目标对齐。检查手动交互后的重复定位、回到首项及末项可达。

## 布局与对齐

同一行的多个元素需要分别对齐时，外层 `View` 使用横向 Flex 划分区域。固定区域按内容或点击范围确定宽度并设置 `flex-shrink: 0`；剩余区域使用 `flex: 1 1 0; min-width: 0`，内容在各自区域内对齐。需要相对整行居中的区域，其左右区域保持等宽。行宽承接实际容器，行高容纳文字、控件和内边距。

```tsx
<View className="info-row">
  <View className="info-row__main"><Text>{primary}</Text></View>
  <View className="info-row__side"><Text>{secondary}</Text></View>
</View>
```

```css
.info-row { width: 100%; min-height: 48px; display: flex; flex-direction: row; align-items: center; }
.info-row__main { flex: 1 1 0; min-width: 0; display: flex; flex-direction: row; justify-content: center; }
.info-row__side { flex: 0 0 80px; display: flex; flex-direction: row; justify-content: flex-end; }
```

示例尺寸按目标设计与实际容器调整，生成后核对长文字和点击范围。

## 尺寸、坐标与定位

- 区分设计尺寸、编译后样式单位、运行时测量值、动态偏移和位图像素。布局与定位使用同一单位，或通过当前工具链已确认的转换/实测矩形换算；不直接把设计数值拼成动态 px，不为单个布局问题关闭全局单位转换。
- 事件点保留其坐标系语义，和同系的组件矩形配对后再计算局部位置、缩放和命中。不能仅按字段存在与否依次读取 x/clientX/pageX，再把结果当作同一坐标系。布局、视口或内容变化后重新确认测量值。

### 绝对定位与内容自适应

新增 `position: absolute` 元素，或调整内容、偏移、容器尺寸时，先确认定位容器，检查偏移后的剩余空间。已有布局能容纳内容（如左右偏移已限定宽度）时沿用原写法。纯装饰节点无需按文字定宽。

**文案长度有上限时，按最宽文案确定外框尺寸**

标签或角标伸出小容器时，在绘制背景或边框的 `View` 上设置宽高。使用 `border-box` 时，除文字宽度和行高外，还要计入图标、间距、内边距和边框。省略宽度或使用 `width: auto` 时，仅靠 `white-space: nowrap` 或 `flex-shrink: 0` 无法保证文字入框。

```tsx
<View className="indicator">
  <View className="status"><Text className="status-text">{status}</Text></View>
</View>
```

```css
.indicator { position: relative; width: 28rpx; height: 28rpx; }
.status { position: absolute; left: 34rpx; top: -12rpx; width: 96rpx; height: 52rpx; box-sizing: border-box;
  padding: 6rpx 16rpx; border: 3rpx solid #d63031; display: flex; align-items: center; justify-content: center; }
.status-text { font-size: 26rpx; line-height: 34rpx; white-space: nowrap; }
```

示例外框留给文字的宽度为 `96 - 2 × 16 - 2 × 3 = 58rpx`。单行外高为 `34 + 2 × 6 + 2 × 3 = 52rpx`，按实际行高、字号和最长文案调整，避免小容器同时压缩标签高度。若改在左侧展示，取 `left = -(间距 + 外宽)`，并检查祖先容器是否裁剪。

**内容长度变化大时，将浮层与参照物并列放置**

将提示框或图文面板与参照物放在同一个空间充足的父 `View` 中。按容器宽度限制浮层并允许文字换行。靠近边缘时只移动浮层或换边，保持参照物坐标不变。

下例将提示框置于游标下方。`trackWidth`、`preferredWidth`、`cursorLeft` 和 `cursorWidth` 均为同一轨道内的实际 px 值。取得有效尺寸后渲染，游标移动或容器变化时重新计算。

```tsx
const width = Math.min(preferredWidth, trackWidth)
const center = cursorLeft + cursorWidth / 2
const left = Math.max(0, Math.min(center - width / 2, trackWidth - width))

return (
  <View className="track">
    <View className="cursor" style={{ left: `${cursorLeft}px` }} />
    <View className="details" style={{ left: `${left}px`, width: `${width}px` }}>
      <Text className="details-text">{description}</Text>
    </View>
  </View>
)
```

```css
.track { position: relative; width: 100%; height: 100%; }
.cursor { position: absolute; top: 0; width: 12px; height: 12px; background-color: #2563eb; }
.details { position: absolute; top: 16px; box-sizing: border-box; padding: 8px; background-color: #eef2ff; }
.details-text { white-space: normal; }
```

示例中轨道的父容器有明确宽高，能容纳换行后的内容。需要由内容撑高时，将说明放入正常文档流中的独立行。

**验证场景示例**

切换最短和最长内容，在左侧、中间、右侧及窄容器中核对文字和图标是否完整入框、浮层是否被裁剪、参照物是否保持原位。记录实际渲染环境，WebView 预览结果仅代表该环境。

## 图片加载与异步更新

- 监听 `Image` 的 `onLoad` 时，必须保证图片组件实际宽度和高度均大于 0，且处于可见状态。禁止监听 `display: none` 图片的 `onLoad`，也不能先隐藏图片，再等待 `onLoad` 将其显示。加载中保留图片尺寸，以独立占位层表达 loading/error；成功/失败依据真实回调。
- 初次加载与重试都具有可结束的状态。资源切换、取消、卸载或新请求使旧回调失效，并清理对应 timer；旧资源的回调不能覆盖当前图片或重新出现旧图。

## 验证与交付

工程校验与业务验收沿用 [公共全栈规范](../common/fullstack.md#校验与交付)，按调用入口补充对应场景的检查。发现问题后修复并复验原操作路径；修改共享组件或样式时，复查受影响的使用页面。工程检查、PC 预览与真机验证分别说明实际覆盖范围。
