# tt.openSchema

调用宿主打开 schema

## 能力信息

- 原生 API：`tt.openSchema`
- OpenCard 调用入口：`useCardTaro` 回调中的 `taro.openSchema`
- 能力分类：`unknown`
- 最低基础库：`未确认`
- 版本核验：
  - queryFeAbilityList TechType=4：元数据存在能力、Scope 和线上版本，但 DocUrl、DetailInfo、参数版本均为空。
  - 抖音开放平台官网检索：找到调用说明和白名单说明，未找到最低基础库版本。
  - 文档站 RPCGetPreviewMeta：使用 APIPath、Scope、OnlineVersion 调用后返回系统错误，未取得可用版本。
  - OpenCard manifest 能力清单：确认 OpenCard 实例支持 openSchema，但清单未记录最低基础库版本。
- 是否需要用户授权：`"unknown"`
- 能力来源：兴趣卡 OpenCard API 能力清单

## OpenCard 调用说明

- 在 React 组件顶层调用 `useCardTaro((taro) => { ... })`，通过 `taro.openSchema(...)` 使用当前卡片实例。
- 调用语义：返回 Promise；在 `then/await` 读取成功结果，在 `catch` 记录完整异常。
- 目标为抖音端内的非小程序页面且业务已提供有效 schema 时使用该能力。
- 小程序或小程序内页面统一使用 `navigateToMiniProgram`；不要把小程序 schema 交给 `openSchema`。

## 参数

无。

## 返回值

无。

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 115003 | openSchema:fail host cannot open schema failInfo: , schema == ${schema} | - | - |
| 115001 | openSchema:fail not in valid domains, schema == ${schema} | - | - |
| 115002 | openSchema:fail not in valid appIds, schema == ${schema} | - | - |

## Taro 代码示例

来源：[兴趣卡原 Skill 的 OpenCard API 能力说明](https://douyin-ai.bytedance.net/skills/2/7665703674215598884?_withType=true&space=%22douyin_experience%22)

`schema` 由业务服务返回，只用于打开抖音端内的非小程序页面。

```tsx
import { useRef } from 'react';
import { Button } from '@tarojs/components';
import { useCardTaro } from '@tarojs/taro';

export default function OpenSchemaDemo({ schema }: { schema: string }) {
  const taroRef = useRef<openCardTaro>();
  useCardTaro((taro) => { taroRef.current = taro; });

  const openSchema = async () => {
    try {
      const result = await taroRef.current?.openSchema({ schema });
      console.log('openSchema success', result);
    } catch (error) {
      console.error('openSchema fail', error);
    }
  };

  return <Button onClick={() => void openSchema()}>打开抖音页面</Button>;
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
