# button

按钮，用于强调操作并引导用户去点击。

## 能力信息

- Taro 组件：`Button`
- 能力分类：`list`
- 最低基础库：`1.0.0`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/component/list/button

## OpenCard 使用说明

- 从 `@tarojs/components` 导入 `Button`，在 TSX 中使用 Taro/React 属性名。
- 下方“OpenCard 可用属性”和“OpenCard 可用事件”是该组件在卡片场景的组件专属范围；公共的 `className`、`style`、`id`、`data-*` 属性继续按 Taro 组件类型使用。
- 普通点击使用 `onClick`；打开抖音视频页时使用 `openType="navigateToVideoView"`、`dataVideoId`、`dataVideoType="raw"` 和 `onNavigateToVideoView`。兴趣卡分享使用 `openType="share"`，并在页面入口注册 `useShareAppMessage`；作品卡不支持。分享的抖音 iOS / Android / 鸿蒙目标最低客户端版本为 41.6.0，实际支持以客户端合入和发布为准；真机按下方示例检查宿主和客户端版本，低版本及不支持宿主的展示由开发者决定；devtools 允许使用分享按钮验证预览流程，其他未知平台不可按支持处理。

- OpenCard 支持通过 `hideBorder` 隐藏按钮默认边框；`hoverStayTime` 不在当前属性范围。
- OpenCard 用法：当前属性范围不包含 `hoverStartTime`、`hoverStayTime`、`hoverStopPropagation`，点击态通过业务样式类实现。
- `searchVideo` 的 `item_id` 为空时，从同一条结果的 `link` 中提取 `/video/{item_id}`；无法提取时跳过该条，不构造视频 ID。
- `onNavigateToVideoView` 使用项目已有的 OpenCard Button 类型扩展，并基于 `@tarojs/components` 官方导出追加类型，确保官方导出保持完整。
- `onNavigateToVideoView` 输出 `errMsg`、`errNo` 和当前视频 ID，便于真机核对跳转结果。

## OpenCard 可用属性

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `openType` | string | 否 | - | - | 兴趣卡分享设置为 `share`（抖音 iOS / Android / 鸿蒙目标最低客户端 41.6.0）；打开抖音视频页设置为 `navigateToVideoView`（2.92.0 起）。 |
| `dataVideoId` | string | 条件必填 | - | 2.92.0 | `openType="navigateToVideoView"` 时传入未加密的抖音视频 id。 |
| `dataVideoType` | string | 否 | raw | - | 视频 id 类型，兴趣卡使用 raw。 |
| `hideBorder` | boolean | 否 | false | - | 是否隐藏按钮默认边框。 |

## OpenCard 可用事件

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `onClick` | function/event | 否 | - | - | 普通点击事件。 |
| `onNavigateToVideoView` | function/event | 否 | - | 2.92.0 | 打开视频页后的结果事件；通过 event.detail 读取 errMsg 和 errNo。 |

## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 147501 | im:fail service error : ${errMsg} | - | - |
| 147502 | launchApp:fail app json config error | - | - |

## Taro 代码示例

```tsx
import { Button } from '@tarojs/components';

type SearchVideoItem = {
  item_id?: string;
  link?: string;
};

function resolveVideoId(item: SearchVideoItem) {
  return item.item_id || item.link?.match(/\/video\/(\d+)/)?.[1] || '';
}

export default function ButtonDemo({ item }: { item: SearchVideoItem }) {
  const videoId = resolveVideoId(item);

  return (
    <>
      <Button
        className='primary-button'
        hideBorder
        onClick={(event) => console.log('button click', event.detail)}
      >
        查看详情
      </Button>
      {videoId ? (
        <Button
          openType='navigateToVideoView'
          dataVideoId={videoId}
          dataVideoType='raw'
          onNavigateToVideoView={(event) => {
            const detail = event.detail;
            if (detail?.errNo) {
              console.error('navigateToVideoView fail', { videoId, ...detail });
              return;
            }
            console.log('navigateToVideoView success', { videoId, ...detail });
          }}
        >
          打开抖音视频
        </Button>
      ) : null}
    </>
  );
}
```

兴趣卡页面入口中的分享示例：

兴趣卡 Card 分享以抖音 iOS / Android / 鸿蒙客户端 `41.6.0` 为目标最低版本（实际支持以客户端合入和发布为准）；其他未知平台不可按支持处理。此版本判断以客户端与 Card 基础库匹配为前提，不验证动态基础库版本。

通过 `useCardTaro` 的实例 `taro.getSystemInfoSync()` 读取宿主 `appName`、客户端 `version` 和系统 `platform`；以 `appName` 识别宿主（忽略大小写，抖音为 `Douyin`），不要用 `platform` 识别宿主。当前客户端的兴趣卡分享仅支持抖音宿主，抖音极速版、抖音火山版等其他宿主暂不支持，待客户端支持后可调整限制。iOS / Android / 鸿蒙真机按数字段比较版本与 `41.6.0`；不要比较操作系统 `system` 或 `SDKVersion`，也不要用 `canIUse('button.open-type.share')` 代替。`platform` 为 `devtools` 时可使用分享按钮验证预览流程；模拟器的实际支持以预览结果为准。卡片实例暂不可用时系统信息读取可能抛错，这不代表客户端版本过低。推荐在当前卡片组件内保留上一次有效的版本判断结果，后续读取异常或数据无效时不要覆盖；首次尚无有效结果、无法识别宿主或版本、未知平台时保持未知，不按支持处理。低版本和未知状态如何呈现由开发者按产品需要决定，例如隐藏按钮或提示重试；下面的隐藏按钮仅为示例。`useShareAppMessage` 仍须在组件顶层无条件注册。

```tsx
import { useState } from 'react';
import { Button, View } from '@tarojs/components';
import { useCardTaro, useShareAppMessage } from '@tarojs/taro';

// 仅对已验证格式的版本按数字段比较，避免用字符串比较版本号。
function supportsShareVersion(version: unknown): boolean {
  if (typeof version !== 'string' || !/^\d+(\.\d+)+$/.test(version)) return false;
  const current = version.split('.').map(Number);
  const minimum = [41, 6, 0];
  for (let i = 0; i < Math.max(current.length, minimum.length); i++) {
    const difference = (current[i] ?? 0) - (minimum[i] ?? 0);
    if (difference !== 0) return difference > 0;
  }
  return true;
}

export default function CardPage() {
  const [supportShare, setSupportShare] = useState<boolean | null>(null);
  useCardTaro((taro) => {
    try {
      const { version, platform, appName } = taro.getSystemInfoSync();
      const os = typeof platform === 'string' ? platform.toLowerCase() : '';
      const host = typeof appName === 'string' ? appName.trim().toLowerCase() : '';
      if (os === 'devtools') {
        setSupportShare(true);
      } else if (host && host !== 'douyin') {
        setSupportShare(false);
      } else if (host === 'douyin' && ['ios', 'android', 'harmony', 'openharmony'].includes(os) && typeof version === 'string' && /^\d+(\.\d+)+$/.test(version)) {
        setSupportShare(supportsShareVersion(version));
      }
    } catch (error) {
      console.warn('读取客户端版本失败，保留已有判断', error);
    }
  });
  useShareAppMessage(({ from }) => from === 'button' ? {
    targetType: 2,
    path: '/pages/index/index?roomId=1001',
    success: (result) => console.log('分享成功', result),
    fail: (error) => console.error('分享失败', error),
    complete: (result) => console.log('分享结束', result),
  } : {});
  return (
    <View>
      {supportShare === true ? (
        <Button openType='share'>分享</Button>
      ) : null}
    </View>
  );
}
```

## 使用与验证

按官网文档确认子节点、布局要求和 Taro 属性名后写入 TSX。在真机触发事件：使用 `console.log` 输出 `event.detail`，错误事件使用 `console.error` 输出完整事件对象，并根据页面表现和控制台输出确认功能及样式。
