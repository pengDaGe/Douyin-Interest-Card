# 服务端：按模型区分的参数限制

## 适用范围

当任务涉及以下任一内容时读取本文件：

- 用户明确要求做模型参数校验
- 已知 `ModelKey`，且需要决定 `Prompt`、`ReferenceImages`、`Size`、`ImageNum`、`Resolution`、`Duration`、`FPS` 等参数边界
- 需要判断某个图片/视频模型是否支持多图、首尾帧、参考图、流式图片、透明背景等能力

不要在只需要普通接口封装时加载本文件。当前网关入参是统一包装字段，但真正限制要按 `ModelKey` 对应模型生效，不能只按网关字段做统一校验。

## 总原则

- 先通过 `ModelKey` 判断模型族，再选择对应校验策略。
- `ModelKey` 必须来自显式模型配置，例如单模型字段 `model_key`，或多模型配置 `ModalInfoList[].model_key`，或 skill 中明确的兜底 model_key
- `<tool id="...">`、tool id、tool name、模型展示名、中文标签都不是 `ModelKey`。不要把 `<tool id="all_gpt-image-2">`、`all_mdl_xxx`、展示给用户的模型名或工具名裁剪后当成运行时 `ModelKey`。
- 当前 AI 平台网关字段仍按现有 OpenAPI 协议传参，例如图片/视频接口使用 PascalCase 的 `ModelKey`、`Prompt`、`ReferenceImages`、`Size`、`Ratio`、`ImageNum`、`Watermark`。
- 本文件里的通用模型字段，如 `prompt`、`image`、`content`、`resolution`、`frames`，只用于理解模型能力映射，不要直接替换当前网关字段名。
- 如果模型限制和网关联调示例不一致，生成代码时优先保留当前网关字段风格，并把限制写在模型策略层或校验层。

## 流式文本模型

### Doubao-Seed-1.6-back / Doubao Seed 1.6 系列

- 当前联调模型示例：`Doubao-Seed-1.6-back`
- 当前网关请求体核心字段：`messages`、`model_tenant`、`model_key`、`params`
- `messages[].role`：常见值 `system` / `user` / `assistant`
- `messages[].content`：适合纯文本；图文/视频理解优先使用新版 `input` 多模态协议，不要强塞进旧 `messages`
- `params.temperature`：常见建议 `0-1`；深度思考任务建议 `0-0.4`
- `params.max_tokens`：Seed 1.6 系列回答长度可到 32K，默认回答长度通常 4K
- `params.max_completion_tokens`：包含思考内容时可到 64K；如果使用它，不要同时传 `max_tokens`
- `params.top_p`：可选；不要和 `temperature` 同时大幅调整
- 输入长度：Seed 1.6 系列常见上下文窗口 256K，最大输入长度 224K；实际以 Endpoint 配置为准

### 新版抖音云流式协议

新版路径示例：`/dy_open_api/douyin_cloud/llm_gen/ark_stream_generate/`

- 推荐使用 `input` 字段；`messages` 是兼容旧协议
- `input` 与 `messages` 同时存在时，以 `input` 为准
- `messages` 只适合纯文本 `role/content`，不支持多模态 content part
- 多模态图片必须使用支持 `input_image` 的多模态 Endpoint；纯文本模型传图会被拒绝

## 图片模型

### glm-image

当前联调示例模型：`glm-image`

- `Prompt`：对应模型侧 `text`
- `ReferenceImages`：对应模型侧 `image_url`
- `Prompt` 和 `ReferenceImages` 至少一个非空
- `Size`：优先使用 `1k` / `2k` / `4k`；是否支持 `1024x1024` 需按当前网关确认
- `ImageNum`：建议先按 `1` 使用；多图能力需确认当前网关是否支持
- `Watermark`：当前网关字段是正向 `Watermark`；不要和模型侧 `ignore_watermark` 语义写反
- `FastMode`：GLM-image 文档没有明确列为有效参数；网关可透传时也不要依赖它一定生效
- `KeepRatio`：GLM-image 文档中 `keep_aspect_ratio` 被划掉，不建议作为有效能力依赖

### doubao-seedream-4-0-250828 / Seedream 4.0

- `Prompt`：必填；建议中文不超过 300 个汉字，英文不超过 600 个单词
- `ReferenceImages`：可选，支持 HTTP(S) URL 或 JPEG/PNG Base64 Data URI；最多 10 张；单图不超过 10 MB。相册读取的裸 Base64 必须先规范化，不能直接透传。
- `Size`：不要混用两种模式：
  - 智能宽高比：`1K` / `2K` / `4K`
  - 直接像素：`widthxheight`
- `Size` 默认示例：`2048x2048`
- 直接像素模式：总像素范围 `[1024x1024, 4096x4096]`，宽高比范围 `[1/16,16]`
- `ImageNum`：Seedream 4.0 多图不是简单 `n`；模型侧需要 `sequential_image_generation=auto` 和 `sequential_image_generation_options.max_images`
- `max_images`：范围 `[1,15]`，且输入参考图数量 + 输出图片数量不超过 15
- `Watermark`：默认通常为 `true`；传 `false` 表示不添加“AI生成”水印
- `FastMode`：模型侧可映射为 `mode=fast`；`standard` 质量更高耗时更长，`fast` 更快但质量一般
- `response_format`：支持 `url` / `b64_json`；`url` 链接通常有有效期，例如 24 小时
- 不建议传 `seed` / `guidance_scale`

#### Seedream 参考图规范化示例

服务端可复制以下 helper（需在服务端安装 `sharp`）。它保留合法 URL 和已有 Data URI，检查 Base64、图片格式与可解码性；不把未知格式猜成 JPEG。URL 的内容由模型服务读取，调用方仍须保证其可访问且符合模型限制。

```ts
import sharp from 'sharp';

export async function normalizeSeedreamReferenceImage(input: string): Promise<string> {
  if (typeof input !== 'string' || !input.trim()) throw new Error('empty_reference_image');
  const value = input.trim();
  if (/^https?:\/\//i.test(value)) {
    const url = new URL(value);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') throw new Error('invalid_reference_url');
    return input;
  }

  const dataUri = /^data:image\/(jpeg|png);base64,([A-Za-z0-9+/]+={0,2})$/i.exec(value);
  if (/^data:/i.test(value) && !dataUri) throw new Error('unsupported_reference_image');
  const encoded = dataUri ? dataUri[2] : value;
  if (encoded.length > Math.ceil(10 * 1024 * 1024 / 3) * 4 ||
      !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(encoded)) {
    throw new Error('invalid_reference_base64');
  }
  const bytes = Buffer.from(encoded, 'base64');
  if (!bytes.length || bytes.length > 10 * 1024 * 1024 || bytes.toString('base64') !== encoded) {
    throw new Error('invalid_reference_base64');
  }
  const jpeg = bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  const png = bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  const format = jpeg ? 'jpeg' : png ? 'png' : undefined;
  if (!format || (dataUri && dataUri[1].toLowerCase() !== format)) throw new Error('unsupported_reference_image');
  await sharp(bytes, { failOn: 'warning' }).raw().toBuffer();
  return dataUri ? input : `data:image/${format};base64,${encoded}`;
}
```

仅对 Seedream 参考图使用此 helper，传入 `ReferenceImages` 前逐项 `await`；无参考图的纯文本请求不调用它。保留已有其他模型的请求行为。

### gpt-image-1

如果后续 `ModelKey` 支持 `gpt-image-1`，不要套用 Seedream 或 GLM 的参数限制。

- `prompt`：最大 32000 字符
- `n` / `ImageNum`：`1-10`
- `quality`：`low` / `medium` / `high` / `auto`
- `size`：`1024x1024` / `1536x1024` / `1024x1536` / `auto`
- `output_format`：`png` / `jpeg` / `webp`
- `background`：`transparent` / `opaque` / `auto`；透明背景要求输出格式支持透明
- `stream`：仅 `gpt-image-1` 支持图片流式
- `partial_images`：`0-3`

## 视频模型

### doubao-seedance-1-0-pro-250528 / Seedance 1.0 Pro

- 支持场景：文生视频、首帧图生视频、首尾帧图生视频
- `Prompt`：对应模型侧 `content[].text`；最多 500 字符
- `ReferenceImages`：
  - 首帧：1 张
  - 首尾帧：2 张
  - 参考图：1-9 张
- 图片 role：
  - 首帧：`first_frame` 或不填
  - 首尾帧：必须分别传 `first_frame` 和 `last_frame`
  - 参考图：每张必须 `reference_image`
- 图生视频场景互斥：首帧、首尾帧、参考图不要混用
- `Resolution`：模型侧示例 `480p` / `720p` / `1080p`；当前网关字段示例仍写 `"1080P"` / `"720P"`
- `Ratio`：
  - T2V：`16:9` / `9:16` / `4:3` / `3:4` / `1:1` / `21:9`
  - I2V：支持 `adaptive`，也可显式传固定比例
- `Duration`：`2-12` 秒整数
- `Frames`：`[29,289]`，且满足 `25+4n`
- `FPS`：该模型建议按 24 校验
- `Seed`：`-1` 到 `2147483647`
- `CameraFixed`：布尔，控制是否固定镜头
- `return_last_frame`：支持；尾帧为 png，尺寸与视频一致，无水印
- 配额：单账号每个视频生成模型默认最多同时处理 10 个任务；每分钟最多创建 600 个任务
- 任务数据、状态、视频 URL 通常只保留 24 小时，业务需要自行持久化

### seedance-1-0-pro-fast-251015 / Seedance 1.0 Pro Fast

- 支持场景：T2V、首帧 I2V
- 不支持：首尾帧、参考图、配音
- 如果需要首尾帧，使用 Seedance 1.0 Pro 或 Lite；如果需要参考图，使用 Lite
- `ReferenceImages`：最多 1 张，仅首帧图
- 首帧图片格式：jpeg / png / webp / bmp / tiff / gif
- 首帧图片宽高比：`(0.4,2.5)`
- 首帧图片边长：`(300,6000)` px
- 首帧图片大小：小于 30 MB
- `Resolution`：`480p` / `720p` / `1080p`
- `Ratio`：
  - T2V：`16:9` / `9:16` / `4:3` / `3:4` / `1:1` / `21:9`
  - I2V：`adaptive` 或显式比例
- `Duration`：`2-12` 秒整数
- `Frames`：`[29,289]`，且满足 `25+4n`
- `FPS`：24
- 并发 / RPM：默认并发 10，RPM 600

### Seedance 1.0 Lite T2V / I2V

- `seedance-1-0-lite-t2v-250428`：文生视频，不允许图片输入
- `seedance-1-0-lite-i2v-250428`：支持参考图、首尾帧、首帧图生视频
- `Resolution`：`480p` / `720p` / `1080p`
- `Ratio`：`16:9` / `4:3` / `1:1` / `3:4` / `9:16` / `21:9`；部分 I2V 场景支持 `adaptive`
- `Duration`：`2-12` 秒
- `Frames`：`[29,289]`，且满足 `25+4n`
- `FPS`：24
- `Seed`：支持
- `CameraFixed`：T2V 支持；I2V 参考图场景存在不支持说明
- `Watermark`：支持
- RPM / 并发：RPM 300，并发 5

## 推荐策略表

### 图片模型策略

| ModelKey | 必填 | 禁止 / 不建议 | 参数限制 |
| --- | --- | --- | --- |
| `glm-image` | `Prompt` 或 `ReferenceImages` 至少一个 | 不建议依赖 `KeepRatio` / `FastMode` | `Size` 优先 `1k` / `2k` / `4k`；`ImageNum` 建议先限制为 1 |
| `doubao-seedream-4-0-*` | `Prompt` | 不传 `seed` / `guidance_scale` | 参考图不超过 10；单图不超过 10 MB；`Size` 为 `1K` / `2K` / `4K` 或 `widthxheight`；多图使用 `sequential_image_generation=auto + max_images` |
| `gpt-image-1` | `Prompt` | 不套用 Seedream 组图参数 | `prompt <= 32000`；`n=1-10`；`size` 只允许 `1024x1024` / `1536x1024` / `1024x1536` / `auto`；`quality=low/medium/high/auto` |

### 视频模型策略

| ModelKey | 支持场景 | 关键限制 |
| --- | --- | --- |
| `doubao-seedance-1-0-pro-250528` | T2V、首帧 I2V、首尾帧 I2V | `duration=2-12`；`frames=[29,289]` 且满足 `25+4n`；支持首尾帧 |
| `seedance-1-0-pro-fast-*` | T2V、首帧 I2V | 禁止 `last_frame` / `reference_image`；首帧图小于 30 MB，格式 jpeg/png/webp/bmp/tiff/gif，宽高比 `(0.4,2.5)`，边长 `(300,6000)` |
| `seedance-1-0-lite-t2v-*` | T2V | 不允许图片输入；`duration=2-12` |
| `seedance-1-0-lite-i2v-*` | 首帧、首尾帧、参考图 I2V | 图片 role 需要严格校验；参考图和首尾帧场景不要混用 |

## 常见坑

- `ImageNum` 不是所有图片模型都支持：GLM-image 建议先按单图，Seedream 4.0 多图要走 `sequential_image_generation_options.max_images`。
- `Size` 不是统一枚举：GLM-image 更像 `1k/2k/4k`；Seedream 支持 `1K/2K/4K` 或 `widthxheight`；gpt-image-1 只支持固定尺寸枚举。
- Seedance 的 `Duration` 和 `Frames` 不建议同时传，二者都控制时长，选择一个即可。
- 视频图生场景互斥：首帧、首尾帧、参考图不要混用。
- Pro Fast 不支持首尾帧/参考图，只支持 T2V 和首帧 I2V。
- 流式文本多模态不要用旧 `messages`；旧 `messages` 只适合纯文本，图文理解建议改用新版 `input` content part。
- `Source` 枚举需以当前网关实际枚举为准；联调图片/视频示例传 `Source=5`。
