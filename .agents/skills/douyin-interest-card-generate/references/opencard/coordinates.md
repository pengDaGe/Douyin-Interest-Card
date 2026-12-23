# OpenCard 点击坐标

本文件的坐标字段表和换算规则只适用于 `opencard/src/` 中组件返回的原始点击 / 触摸事件；普通小程序 / 落地页不适用。无需位置的操作直接绑定 handler。

OpenCard 原始组件事件的坐标规则以本文件为准；`${SKILL_DIR}/references/common/canvas-2d.md` 第 7 节的取值顺序和坐标换算示例不适用于 OpenCard，不用其通用取点模板替代下表。

Three.js 拾取按 `${SKILL_DIR}/references/common/canvas-3d.md`「3.2 OpenCard 点击」接入：组件原始事件通过 `THREE.dispatchTouchEvent` 原样转发；`renderer.domElement` 的 `pointerdown` / `pointerup` 回调使用该节的 `event.clientX/clientY` 与 `renderer.domElement.getBoundingClientRect()` 配对计算。这些回调不适用本表的原始组件事件规则，不改用 `pageX/pageY` 或再次扣除宿主偏移。

## 字段 → 坐标原点 → 正确用法

真机中的 OpenCard 卡片嵌套在抖音页面内，卡片页面原点与客户端窗口原点可能不重合。因此，`clientX/clientY` 与 `pageX/pageY` 可能相差卡片在宿主页面中的位置偏移，不能直接混用。

```text
抖音客户端窗口 / Native 页面（O_N：clientX/clientY）
└─ OpenCard 卡片页面（O_P：pageX/pageY、点击事件的 detail.x/y）
   └─ Canvas 自身（O_C：touch.x/y）
      └─ 同一个点击点 P
```

`touch` 指 `event.touches[i]` 或 `event.changedTouches[i]`。下表说明抖音客户端卡片事件的坐标字段。

| 字段及事件来源 | 坐标原点 | 正确用法 |
| --- | --- | --- |
| 原始卡片点击的 `touch.pageX/pageY` | 卡片页面左上角 | 优先使用，与卡片 SelectorQuery 的 `rect.left/top` 相减，得到区域内局部位置 |
| 该点击事件的 `event.detail.x/y` | 卡片页面左上角 | page 坐标缺失时作为候选；只适用于 detail 确实表示卡片点击位置的事件 |
| 原始卡片点击的 `touch.clientX/clientY` | 抖音客户端窗口左上角 | 不能直接减卡片内矩形；确需使用时，先转换为卡片内坐标 |
| 按标准 CanvasTouch 契约返回的 `touch.x/y` | Canvas 组件自身左上角 | 已是 Canvas 内局部位置，直接使用；不再减卡片矩形原点 |
| 卡片 SelectorQuery 的 `rect.left/top` | 卡片页面左上角 | 目标区域的位置，与卡片内点击坐标配对；`rect.width/height` 是区域显示尺寸 |

**Web 端差异**：Web 原生事件的 page 坐标相对内部完整文档，client 坐标相对内部可视区域；内部无滚动时两者可能相等。卡片业务沿用预览适配后的事件与测量契约，不额外叠加外层 iframe 位置，也不因 Web 端数值相等就将 client 坐标直接用于抖音客户端。业务代码不为此新增平台分支。

CanvasTouch 的 `touch.x/y` 与点击事件的 `event.detail.x/y` 是不同字段，不能互换；前者的标准定义见[抖音事件文档](https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/framework/view/ttml-event)。组件若返回其他结构，按其实际契约解释，不能只凭字段名判断原点。Slider 的 `detail.value`、Swiper 的 `detail.current` 和 `detail.dx/dy` 分别是业务值、索引和位移，不是绝对点击坐标。

## 取点与换算

- 按下读取本次新增触点，抬起从 `event.changedTouches` 读取本次离开触点；`event.touches` 只含当前仍接触的手指，可能为空。配对按下与抬起时使用同一 `identifier`；取消事件只清理状态，不触发完成点击。
- 坐标两轴来自同一触点、同一字段来源，均为有限数字；`0` 有效，不用 `||` 判缺失或逐轴拼接。触点候选无效时可继续查找该事件中同一坐标系的候选。
- 对卡片内坐标，计算 `localX = cardX - rect.left`、`localY = cardY - rect.top`；标准 CanvasTouch 的 `touch.x/y` 已是局部坐标，跳过这一步。需要归一化时再除以 `rect.width/height`，映射到逻辑绘制 / 设计尺寸时再乘对应逻辑宽高，不重复扣偏移或乘 DPR / rpx 比例。
- 矩形来自节点挂载后的实际测量；未测量或宽高为零时不计算命中，布局和尺寸变化后重测。保留真实越界判断，不用 clamp、扩大热区或调整 CSS 掩盖偏移。

例如卡片在窗口中的位置为 `(20, 140)`，Canvas 在卡片内的 `rect.left/top = (30, 90)`，同一个点击点 P：

```text
相对 O_N：clientX/clientY = (170, 310)
相对 O_P：pageX/pageY = detail.x/y = (150, 170)
相对 O_C：touch.x/y = (120, 80)
```

用卡片页面坐标换算：`(150, 170) - (30, 90) = (120, 80)`；Canvas 的 `touch.x/y` 已是这个局部位置，直接使用。若把 client 坐标直接减卡片内矩形，会错误地得到 `(140, 220)`。

事件支持范围沿用 `${SKILL_DIR}/references/opencard/components.md`，不增加业务层 move、拖拽或滑动手势。
