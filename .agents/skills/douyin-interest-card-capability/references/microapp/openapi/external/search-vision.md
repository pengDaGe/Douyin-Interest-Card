# 抖音图搜能力（searchVision）

服务端通过 `@open-dy/ai_coding_sdk/openapi` 的 `searchVision` 调用该能力。

## 能力信息

- SDK：`@open-dy/ai_coding_sdk/openapi@1.0.27`
- 方法：`searchVision`
- 能力分类：搜索
- 授权类型：无需用户授权
- 服务域：开放域
- 能力 key：`dy.open.vison.search`
- scope：`vision.search`
- 凭证类型：`application_token`
- 底层接口：`POST /api/douyin/v1/search/vision_geneal/`
- 支持清单：[OpenAPI 使用规范](../../../common/openapi/external/guide.md#当前支持的-openapi-清单)

## 使用前检查

- 决定使用本接口后，必须在当前 AI Coding 会话中调用平台工具 `custom_component`，将 `{"capacity":{"capacity_key":"dy.open.vison.search","interface_path":"/api/douyin/v1/search/vision_geneal/","capacity_name":"抖音图搜能力"}}` 传给 `component`，仅用于在对话中展示选用的能力。项目服务端只接入对应 SDK。是否需要用户授权，以接口条目的「授权类型」为准。调用凭证按接口文档处理。
- 确认应用已开通该能力 key 和 scope。
- 开发环境通过 `CallOptions.delegateToken` 传入有效的应用侧调用凭证；云调用环境使用平台注入链路。

## 调用签名

```ts
searchVision(params: VisionSearchParams, options?: CallOptions): Promise<OpenAPIResponse<VisionSearchResponse>>
```

## 入参

`image: string/Blob/ArrayBuffer/Uint8Array`（URL/blob/base64 均可）+ 17 个设备参数：`_rticket/ac/os/device_id/os_version/is_android_pad/cpu_support_64/language/device_type/host_abi/resolution/os_api/device_brand/device_platform/is_android_fold/dpi/ts`

## 返回值

`data.{ business_config: object, business_data[]: { item_id: string, title: string, cover: string, author_name: string, similarity: number } }`

## 能力使用规则

- 按 SDK 参数类型传入 `image`。

## 服务端调用示例

```ts
import {
  searchVision,
  type VisionSearchParams,
  type CallOptions,
} from '@open-dy/ai_coding_sdk/openapi';

export async function callSearchVision(
  params: VisionSearchParams,
  options?: CallOptions,
) {
  // 开发环境可通过 options.delegateToken 传入应用侧调用凭证。
  try {
    const result = await searchVision(
      params,
      options,
    );
    console.log('searchVision success', result);
    return result;
  } catch (error) {
    console.error('searchVision fail', error);
    throw error;
  }
}
```

## 验证

调用成功时使用 `console.log` 输出 SDK 返回结果；调用失败时使用 `console.error` 输出完整错误。根据实际返回数据确认业务字段，并保留错误处理。
