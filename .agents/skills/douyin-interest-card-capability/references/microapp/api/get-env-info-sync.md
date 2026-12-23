# tt.getEnvInfoSync

获取小程序环境信息。

## 能力信息

- 调用入口：`tt.getEnvInfoSync`
- 调用形式：同步
- 能力分类：`foundation/env`
- 最低基础库：`2.21.0`
- 是否需要用户授权：`false`
- 官网文档：https://developer.open-douyin.com/docs/resource/zh-CN/mini-app/develop/api/foundation/env/get-env-info-sync

## 参数

无。

## 返回值

| 字段 | 类型 | 必填 | 默认值 | 字段最低基础库 | 说明 |
| --- | --- | --- | --- | --- | --- |
| `microapp` | object | 未标注 | - | 2.21.0 | 小程序信息 |
| `microapp.mpVersion` | string | 未标注 | - | 2.21.0 | 小程序版本号 |
| `microapp.envType` | string | 未标注 | - | 2.21.0 | 小程序环境 |
| `microapp.appId` | string | 未标注 | - | 2.21.0 | 小程序 appId |
| `common` | object | 未标注 | - | 2.21.0 | 通用参数 |
| `common.USER_DATA_PATH` | string | 未标注 | - | 2.21.0 | 用户数据存储的路径（默认值 ttfile://user） |

## 回调

无元数据。
## 错误码

| 错误码 | 错误信息 | 原因 | 处理建议 |
| --- | --- | --- | --- |
| 101192 | getEnvInfoSync:fail native exception xxx | - | - |

## Taro 代码示例

来源：[抖音开放平台官方示例](https://developer.open-douyin.com/docs/playground?project_id=tma-demo&version=1.0.0.22&entry=pages/API/tt-get-env-info-sync&codes_select=ttml,ttss,js)

```tsx
import Taro from '@tarojs/taro';
import { Button, Text, View } from '@tarojs/components';
import { useState } from 'react';

export default function EnvInfo() {
  const [envType, setEnvType] = useState('');

  const readEnvInfo = () => {
    const envInfo = Taro.getEnvInfoSync();
    console.log('getEnvInfoSync success', envInfo);
    setEnvType(envInfo.microapp?.envType ?? 'unknown');
  };

  return (
    <View>
      <Button onClick={readEnvInfo}>获取环境信息</Button>
      <Text>{envType}</Text>
    </View>
  );
}
```

## 验证

在真机执行能力调用：成功路径使用 `console.log` 输出返回结果，失败或异常路径使用 `console.error` 输出完整错误，并根据控制台输出确认调用结果。
