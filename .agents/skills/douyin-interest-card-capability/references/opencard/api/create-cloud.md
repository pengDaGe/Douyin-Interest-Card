# tt.createCloud

抖音云创建

## 能力信息

- 原生 API：`tt.createCloud`
- OpenCard 调用入口：`useCardTaro` 回调中的 `taro.createCloud`
- 能力分类：`unknown`
- 最低基础库：`2.70.0`
- 是否需要用户授权：`"unknown"`
- 能力来源：兴趣卡 OpenCard API 能力清单

## OpenCard 调用说明

- 在 React 组件顶层调用 `useCardTaro((taro) => { ... })`，通过 `taro.createCloud(...)` 使用当前卡片实例。
- 调用语义：直接返回同步结果；调用后立即读取并用 `console.log` 验证返回值。

## 参数

无。

## 返回值

无。

## 回调

无元数据。
## 错误码

无元数据。

## Taro 代码示例

来源：[兴趣卡原 Skill 的 OpenCard API 能力说明](https://douyin-ai.bytedance.net/skills/2/7665703674215598884?_withType=true&space=%22douyin_experience%22)

`envID` 和 `serviceID` 使用当前项目的抖音云环境配置。

```tsx
import { useCardTaro } from '@tarojs/taro';

type CloudProps = { envID: string; serviceID?: string };

export default function CreateCloudDemo({ envID, serviceID }: CloudProps) {
  useCardTaro((taro) => {
    try {
      const cloud = taro.createCloud({ envID, ...(serviceID ? { serviceID } : {}) });
      console.log('createCloud success', cloud);
    } catch (error) {
      console.error('createCloud fail', error);
    }
  });

  return null;
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
