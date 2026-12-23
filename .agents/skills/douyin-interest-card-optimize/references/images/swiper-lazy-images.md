# 多图轮播与长列表图片按需挂载

## 适用范围

开发或检查包含 `<Swiper>`、横向卡片画廊、多图图鉴列表或首屏叠加多层大图的兴趣卡时读取。单张图片的尺寸缩放与编码压缩按 [oversized-images.md](oversized-images.md) 处理，静态小图内联按 [../startup/inline-images.md](../startup/inline-images.md) 处理，宿主注入数据消费与展示资格边界按 [../startup/prefetched-card-data.md](../startup/prefetched-card-data.md) 处理。

## 检查要点

1. **一次性全量挂载大量含图项**：检查 `<Swiper>` 或列表是否直接 `items.map(...)` 一次性挂载几十甚至上百个 `<SwiperItem>` 及内部 `<Image>`。全量挂载会在首屏触发大量节点创建和外链原图并发下载解码，严重挤占当前主图带宽。
2. **首屏大图带宽竞争**：检查是否存在与核心业务主图同时加载的全屏装饰性背景图，评估其是否与主视觉争夺首屏网络与解码资源（注意背景图本身不套用 `oversized-images.md` 的强行压缩流程；若设计允许改用轻量 CSS 渐变/纯色背景，应先向用户说明视觉变化并确认）。
3. **异步列表返回前的首屏呈现**：若页面等待全量列表返回前全程只展示 loading 空白态，先按 [prefetched-card-data.md](../startup/prefetched-card-data.md) 核对宿主注入数据是否已被首屏及时消费，再核对业务合同是否允许默认首条静态内容兜底；**合同要求鉴权或资格校验前禁止展示的，不得强行提前展示静态内容**。
4. **禁止通过延后更大面积大图伪优化首屏**：当首屏同时包含小尺寸静态图与视觉面积更大的主图/雪碧图（如全幅动效图层）时，仅把更大面积图层推迟到小图加载完成之后再挂载，反而会推后首屏最大视觉元素的完成时间。此类大图应从像素尺寸、编码体积或更轻量的主视觉实现方案治理，不采用“先画小图再晚挂更大图”的做法。
5. **异步卸载与回调边界防御**：检查异步拉取列表回写前是否具备卸载清理保护（避免组件卸载后写回状态），以及 `<Swiper>` 切换回调对空数组或越界索引的防御处理。

## 推荐改造模式

- **渐进窗口挂载 + 当前项邻近懒加载**：
  - 项数较多（如 ≥ 10 项）时，维护已解锁的渲染窗口上限（例如初始仅挂载前 6~8 项，随 `currentIndex` 接近末尾动态扩窗至全量），避免首屏创建数百个列表项节点。
  - 在已挂载项中，仅对当前项及前后相邻项（如 `Math.abs(index - currentIndex) <= 1`）渲染真实 `<Image>`，其余项渲染同尺寸轻量占位 `<View>` 保持高度和滑动轨道稳定。
  - 项数极少（如 ≤ 3 项）且同屏需同时展示全部图片时，不强行拆分。

```tsx
// 正例：渐进窗口挂载 + 当前项邻近（current ± 1）懒挂真实 <Image>
const visibleLimit = Math.min(items.length, Math.max(8, currentIndex + 4));
const visibleItems = items.slice(0, visibleLimit);

<Swiper current={currentIndex} onChange={handleChange}>
  {visibleItems.map((item, idx) => {
    const shouldLoadImage = Math.abs(idx - currentIndex) <= 1;
    return (
      <SwiperItem key={item.id}>
        {shouldLoadImage ? (
          <Image className="card-cover" src={item.image} mode="aspectFill" />
        ) : (
          <View className="card-cover card-cover-placeholder" />
        )}
      </SwiperItem>
    );
  })}
</Swiper>
```

## 业务影响确认与验证要求

对已有工程修改前按 [业务影响确认](../verification.md) 和 [用户变更确认](../verification.md) 核实并取得确认：

- **保持完整浏览契约**：确认用户仍可连续滑动/轻点遍历全量列表项，总计数（如 `当前序号/总数`）、底部说明、完成态、已浏览记录与跳转参数完全不受渐进窗口裁剪影响。
- **保持视觉与展示资格**：若涉及移除装饰背景图或增加默认首条展示，必须提前说明视觉或首帧内容变化并核对业务资格合同；不得破坏原图的展示比例与清晰度。
- **不夸大结论**：完成统一 `pnpm verify` 与 diff 复核后，提醒用户重点确认滑动切换与切图加载是否顺畅；无真机实测对比时不宣称首屏速度已提升。
