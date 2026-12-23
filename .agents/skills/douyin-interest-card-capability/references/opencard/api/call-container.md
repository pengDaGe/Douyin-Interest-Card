# tt.callContainer

调用抖音云容器服务。兴趣卡业务请求通过 Network.request(taro, options) 使用该能力。

## 能力信息

- 原生 API：`tt.callContainer`
- OpenCard 调用入口：`useCardTaro` 回调中的 `Network.request(taro, options)`
- 能力分类：`cloud/container`
- 最低基础库：`未确认`
- 版本核验：
  - OpenCard manifest 能力清单：OpenCard 实例暴露根级 callContainer，但清单未记录最低基础库版本。
  - 抖音云官网文档：官网只明确 Cloud.callContainer 从 2.70.0 开始支持，调用入口与 OpenCard 根级 tt.callContainer 不同，未直接套用。
  - queryFeAbilityList TechType=4：未找到根级 tt.callContainer 元数据。
- 是否需要用户授权：`"unknown"`
- 能力来源：兴趣卡 OpenCard API 能力清单

## OpenCard 调用说明

- 在 React 组件顶层调用 `useCardTaro((taro) => { ... })` 获取当前卡片实例，并调用 `Network.request(taro, options)`。
- 调用语义：`Network.request` 返回 Promise；在 `then/await` 读取成功结果，在 `catch` 记录完整异常。
- 工程网络层内部使用 `callContainer` 完成容器调用。
- `timeout` 取值范围为 `0～60000ms`；超出范围时在请求发出前返回参数错误。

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

兴趣卡业务通过网络层使用容器调用能力。

```tsx
import { useCardTaro } from '@tarojs/taro';
import { Network } from '@/network';

async function callContainer(taro: openCardTaro) {
  try {
    const response = await Network.request(taro, {
      url: '/api/dy_card/data',
      method: 'GET',
    });
    console.log('callContainer success', response.data);
  } catch (error) {
    console.error('callContainer fail', error);
  }
}

export default function CardDataLoader() {
  useCardTaro((taro) => {
    void callContainer(taro);
  });

  return null;
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
