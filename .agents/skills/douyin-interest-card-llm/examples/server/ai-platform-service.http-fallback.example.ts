/**
 * fallback 示例：仅在完成 SDK 可用性检查后，确认以下任一条件成立时才允许参考：
 * 1. 项目未安装 `@open-dy/ai_coding_sdk`
 * 2. `@open-dy/ai_coding_sdk/ai_platform_llm` 子路径不可导入
 * 3. 需要的 SDK 导出不存在
 * 4. 当前 SDK 能力无法覆盖目标场景
 *
 * 如果 SDK 可用，禁止直接照本文件实现运行时代码。默认主路径应改用
 * `ai-platform-service.sdk.example.ts`。
 *
 * 如果确实需要落到业务目录，文件名、类名、函数名都必须显式带 `fallback`
 * 或 `http-fallback` 语义；不要把这里的 http fallback 直接重命名成正式通用
 * client 后长期保留。
 */

type Role = "system" | "user" | "assistant" | "tool";

export interface ContentPart {
  /** 内容类型示例：TEXT=1、IMAGE_URL=2、AUDIO_URL=3、VIDEO_URL=4、FILE_URL=5。 */
  type: number;
  text?: string;
  url?: string;
  data?: string;
  mime_type?: string;
}

export interface ToolCall {
  id: string;
  name: string;
  arguments: string;
}

export interface Message {
  /**
   * 消息角色。当前网关只要求非空；生成代码时按真实业务语义传入。
   */
  role: Role;
  /**
   * 纯文本内容。与 `parts` 二选一；纯文本对话通常只传这个字段。
   */
  content?: string;
  /**
   * 多模态内容。需要传图片、富文本分段或二进制内容时使用；与 `content` 二选一。
   */
  parts?: ContentPart[];
  /**
   * 模型返回的工具调用信息。只有 function calling / tool calling 场景才需要传。
   */
  tool_calls?: ToolCall[];
  /**
   * 工具结果消息回传时，对应的 tool call id。
   */
  tool_call_id?: string;
  /**
   * 工具结果消息回传时，对应的工具名。
   */
  tool_name?: string;
  /**
   * 推理内容或思维链透传字段。仅在上游接口明确支持且业务确实需要时再传。
   */
  reasoning?: string;
}

export interface ModelParams {
  /** 控制采样随机性。 */
  temperature?: number;
  /** 限制输出 token 数量。 */
  max_tokens?: number;
  /** nucleus sampling 参数。 */
  top_p?: number;
  /** 命中停止词后提前结束。 */
  stop?: string[];
  /** 降低重复惩罚。 */
  frequency_penalty?: number;
  /** 控制新主题倾向。 */
  presence_penalty?: number;
  /** 思维模式配置，按上游模型支持情况传入。 */
  thinking_type?: string;
  /** 推理强度配置，按上游模型支持情况传入。 */
  reasoning_effort?: string;
}

/**
 * 本地服务 `/api/ai-platform/stream` 推荐直接接收这组参数，然后原样转成
 * `stream_generate` 的 upstream 请求体。
 *
 * 常见最小可用请求体：
 * - `messages`
 * - `model_tenant`
 * - `model_key`
 *
 * 其余字段按需补充：
 * - `params`：需要控制采样、输出长度、推理强度时传
 * - `tools`：需要 function calling / tool calling 时传
 * - `extra`：需要透传扩展上下文时传
 */
export interface StreamGenerateRequest {
  /**
   * 对话输入消息列表。至少传一条有效消息。
   */
  messages: Message[];
  /**
   * 模型租户。
   * - 单模型场景：直接来自 `model_tenant`
   * - 多模型场景：通常取自 `ModalInfoList[].tenant`
   */
  model_tenant: string;
  /**
   * 模型标识。
   * - 单模型场景：直接来自 `model_key`
   * - 多模型场景：通常取自 `ModalInfoList[].model_key`
   */
  model_key: string;
  /**
   * 模型调用参数。只有需要调温度、最大输出、推理配置等时才传。
   */
  params?: ModelParams;
  /**
   * 工具定义列表。只有需要让模型发起工具调用时才传。
   */
  tools?: Array<{ name: string; description: string; parameters: string }>;
  /**
   * 业务自定义透传字段。没有扩展上下文时可以不传。
   */
  extra?: Record<string, string>;
}

export interface GenerateMessage {
  /** 消息角色，按真实业务语义传入。 */
  Role: Role;
  /** 纯文本内容。与 `Parts` 二选一。 */
  Content?: string;
  /** 多模态内容。需要图片或分段内容时使用；与 `Content` 二选一。 */
  Parts?: Array<{
    Type: number;
    Text?: string;
    Url?: string;
    Data?: string;
    MimeType?: string;
  }>;
  /** tool calling 场景下的工具调用结果。 */
  ToolCalls?: Array<{
    ID: string;
    Name: string;
    Arguments: string;
  }>;
  /** 工具结果消息回传时对应的 tool call id。 */
  ToolCallID?: string;
  /** 工具结果消息回传时对应的工具名。 */
  ToolName?: string;
  /** 推理内容透传字段。仅在上游接口明确支持时再传。 */
  Reasoning?: string;
}

export interface GenerateModelParams {
  /** 控制采样随机性。 */
  Temperature?: number;
  /** 限制输出 token 数量。 */
  MaxTokens?: number;
  /** nucleus sampling 参数。 */
  TopP?: number;
  /** 命中停止词后提前结束。 */
  Stop?: string[];
  /** 降低重复惩罚。 */
  FrequencyPenalty?: number;
  /** 控制新主题倾向。 */
  PresencePenalty?: number;
  /** 思维模式配置，按上游模型支持情况传入。 */
  ThinkingType?: string;
  /** 推理强度配置，按上游模型支持情况传入。 */
  ReasoningEffort?: string;
}

/**
 * 本地服务的非流式文本接口可直接按这组参数接收，然后透传给
 * `generate` upstream 接口。
 *
 * 注意：这四个非流式相关接口都使用 PascalCase 字段，不要混入
 * `stream_generate` 的 snake_case 写法。
 */
export interface GenerateRequest {
  /** 对话输入消息列表。至少传一条有效消息。 */
  Messages: GenerateMessage[];
  /**
   * 模型租户。
   * - 单模型场景：直接来自 `model_tenant`
   * - 多模型场景：通常取自 `ModalInfoList[].tenant`
   */
  ModelTenant: string;
  /**
   * 模型标识。
   * - 单模型场景：直接来自 `model_key`
   * - 多模型场景：通常取自 `ModalInfoList[].model_key`
   */
  ModelKey: string;
  /** 模型调用参数。需要控制温度、最大输出、推理配置时才传。 */
  Params?: GenerateModelParams;
  /** 工具定义列表。只有 function calling / tool calling 场景才传。 */
  Tools?: Array<{ Name: string; Description: string; Parameters: string }>;
  /** 扩展透传字段。没有额外上下文时可不传。 */
  Extra?: Record<string, string>;
}

/**
 * 图片生成请求。常见最小可用字段：
 * - `Prompt`
 * - `ModelTenant`
 * - `ModelKey`
 * - `Source`
 */
export interface GenerateImageRequest {
  /** 文生图提示词。通用图片能力示例范围为 1-5000 字符；Seedream 4.0 建议不超过 300 个汉字或 600 个英文单词。 */
  Prompt: string;
  /** 模型租户，通常来自 `model_tenant` 或 `ModalInfoList[].tenant`。 */
  ModelTenant: string;
  /** 模型标识，通常来自 `model_key` 或 `ModalInfoList[].model_key`。 */
  ModelKey: string;
  /** 调用来源标识。联调示例使用 5；具体枚举以当前网关约定为准。 */
  Source: number;
  /** 参考图列表。Seedream 4.0 最多 10 张，支持 URL 或 data URL，jpeg/png，单图不超过 10 MB。 */
  ReferenceImages?: string[];
  /** 输出尺寸，示例值：1K、2K、4K、1024*1024。 */
  Size?: string;
  /** 宽高比或尺寸表达，示例值：1:1、16:9、1024*1024。 */
  Ratio?: string;
  /** 输出图片数量，示例值：1。 */
  ImageNum?: number;
  /** 是否添加水印。 */
  Watermark?: boolean;
  /** 是否启用快速模式。 */
  FastMode?: boolean;
  /** 是否尽量保持参考图比例。 */
  KeepRatio?: boolean;
}

/**
 * 视频生成请求。第一步先提交任务，第二步再用 `TaskId` 查询状态。
 *
 * 常见最小可用字段：
 * - `Prompt`
 * - `ModelTenant`
 * - `ModelKey`
 * - `Source`
 */
export interface GenerateVideoRequest {
  /** 文生视频提示词。通用视频 content[].text 最多 500 字符。 */
  Prompt: string;
  /** 模型租户，通常来自 `model_tenant` 或 `ModalInfoList[].tenant`。 */
  ModelTenant: string;
  /** 模型标识，通常来自 `model_key` 或 `ModalInfoList[].model_key`。 */
  ModelKey: string;
  /** 调用来源标识。联调示例使用 5；具体枚举以当前网关约定为准。 */
  Source: number;
  /** 参考图列表。首帧、首尾帧、参考图是互斥场景；具体 role 约束按所选模型能力执行。 */
  ReferenceImages?: string[];
  /** 可选输出分辨率，示例值："1080P" / "720P"。 */
  Resolution?: string;
  /** 输出宽高比，示例值：16:9、9:16、1:1。 */
  Ratio?: string;
  /** 视频时长，秒。Seedance 系列示例范围 2-12，默认 5。 */
  Duration?: number;
  /** 帧率。Seedance 系列示例值：16 / 24，方案默认 24。 */
  FPS?: number;
  /** 是否添加水印。 */
  Watermark?: boolean;
  /** 视频风格。 */
  Style?: string;
}

/**
 * 视频任务查询请求。使用提交任务时的模型信息，以及 `generateVideo()` 返回的 `TaskId`。
 */
export interface QueryVideoTaskRequest {
  /** 模型租户。与提交 `GenerateVideo` 任务时的 `ModelTenant` 保持一致。 */
  ModelTenant: string;
  /** 模型标识。与提交 `GenerateVideo` 任务时的 `ModelKey` 保持一致。 */
  ModelKey: string;
  /** 视频生成任务 ID。来自 `GenerateVideo` 返回的 `data.TaskId`。 */
  TaskId: string;
}

export interface AIPlatformEvent {
  id?: string;
  event: string;
  data: string;
  payload?: AIPlatformMessageEventPayload | null;
}

export interface AIPlatformUsage {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
  reasoning_tokens?: number;
  cached_prompt_tokens?: number;
}

export interface AIPlatformMessageEventPayload {
  event?: Message;
  usage?: AIPlatformUsage;
  finish_reason?: string;
  error?: string;
  index?: number;
}

export interface OpenAPIResponse<T> {
  err_no: number;
  err_msg: string;
  log_id?: string;
  data: T;
}

export interface TransportResponseWithBody {
  status: number;
  statusText?: string;
  body: string;
}

export interface GenerateResponseData {
  Message?: GenerateMessage;
  Usage?: {
    PromptTokens?: number;
    CompletionTokens?: number;
    TotalTokens?: number;
    ReasoningTokens?: number;
    CachedPromptTokens?: number;
  };
  FinishReason?: string;
  [key: string]: unknown;
}

export interface GenerateImageResponseData {
  /**
   * 图片生成结果地址。
   * 如果网络库返回 `{status, body: string}`，先 `JSON.parse(body)` 得到 OpenAPI 响应，
   * 再从 `openapi.data.ImageUrls` 读取。
   * URL 除首尾空白外必须原样保留，不要按 Markdown/HTML 链接格式二次推断。
   */
  ImageUrls?: string[];
  [key: string]: unknown;
}

export type ParsedImageGenerateResult =
  | {
    success: true;
    imageUrls: string[];
    raw: OpenAPIResponse<GenerateImageResponseData>;
  }
  | {
    success: false;
    imageUrls: [];
    error: string;
    status?: string;
    raw: OpenAPIResponse<GenerateImageResponseData>;
  };

export interface GenerateVideoResponseData {
  /** 视频生成异步任务 ID。OpenAPI 外壳解析后从 `response.data.TaskId` 读取。 */
  TaskId?: string;
  [key: string]: unknown;
}

export interface QueryVideoTaskResponseData {
  Status?: string;
  TaskId?: string;
  ErrorMessage?: string;
  VideoUrls?: string[];
  LastFrameUrl?: string;
  [key: string]: unknown;
}

const DEV_GATEWAY_ORIGIN = "https://open.douyin.com";
const ONLINE_GATEWAY_ORIGIN = "http://open-douyin-com.openapi.dyc.ivolces.com";
const DEFAULT_REQUEST_TIMEOUT_MS = 60_000;
const DEFAULT_IMAGE_TIMEOUT_MS = 120_000;
const DEFAULT_STREAM_TIMEOUT_MS = 120_000;

type AppEnv = "DEV" | "PROD";

function getAppEnv(): AppEnv {
  const appEnv = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env?.APP_ENV;
  if (appEnv === "DEV") {
    return "DEV";
  }
  return "PROD";
}

function getGatewayOrigin(appEnv: AppEnv): string {
  if (appEnv === "DEV") {
    return DEV_GATEWAY_ORIGIN;
  }
  return ONLINE_GATEWAY_ORIGIN;
}

interface ClientOptions {
  /**
   * 由业务层传入当前环境值。
   * 约定：`APP_ENV === "DEV"` 走开发态；其余值都按线上态处理。
   *
   * 这里故意不在 client 内部直接读取 `process.env.APP_ENV`，
   * 也不要再额外引入 `OPENAPI_BASE_URL` / `baseUrl` / `.env` 去拼网关域名。
   * fallback 示例里域名就是固定两套：
   * - DEV -> https://open.douyin.com
   * - ONLINE -> http://open-douyin-com.openapi.dyc.ivolces.com
   */
  appEnv?: string;
  accessToken?: string;
  timeoutMs?: number;
  imageTimeoutMs?: number;
  streamTimeoutMs?: number;
  defaultHeaders?: Record<string, string>;
}

export class AIPlatformHttpFallbackClient {
  private readonly accessToken?: string;
  private readonly appEnv: AppEnv;
  private readonly timeoutMs: number;
  private readonly imageTimeoutMs: number;
  private readonly streamTimeoutMs: number;
  private readonly defaultHeaders: Record<string, string>;
  private readonly gatewayOrigin: string;

  /**
   * 这个示例只演示最终运行时代码里的模型网关调用。
   * `check_model_permission` 属于 agent 生成代码前的前置判断，不应实现到这个 client、
   * controller、service 或任何线上请求链路里。
   *
   * 示例：
   * `new AIPlatformHttpFallbackClient({ appEnv: process.env.APP_ENV, accessToken })`
   */
  constructor(options: ClientOptions) {
    this.accessToken = options.accessToken;
    this.appEnv = getAppEnv();
    this.timeoutMs = options.timeoutMs ?? DEFAULT_REQUEST_TIMEOUT_MS;
    this.imageTimeoutMs = options.imageTimeoutMs ?? DEFAULT_IMAGE_TIMEOUT_MS;
    this.streamTimeoutMs = options.streamTimeoutMs ?? DEFAULT_STREAM_TIMEOUT_MS;
    this.defaultHeaders = options.defaultHeaders ?? {};
    this.gatewayOrigin = getGatewayOrigin(this.appEnv);
  }

  /**
   * 调用非流式 `generate` 接口。
   * 本地服务如果封装 `/api/ai-platform/generate`，请求体可直接按 `GenerateRequest` 接收。
   */
  async generate(req: GenerateRequest): Promise<OpenAPIResponse<GenerateResponseData>> {
    return this.postJson<OpenAPIResponse<GenerateResponseData>>("/dy_open_api/ai_platform/llm_gen/generate/", req);
  }

  /**
   * 调用图片生成接口。
   * 本地服务如果封装 `/api/ai-platform/image-generate`，请求体可直接按 `GenerateImageRequest` 接收。
   * 图片生成耗时通常比普通文本请求长，服务端下游请求超时默认设置为 120s。
   */
  async generateImage(req: GenerateImageRequest): Promise<OpenAPIResponse<GenerateImageResponseData>> {
    return this.postJson<OpenAPIResponse<GenerateImageResponseData>>(
      "/dy_open_api/ai_platform/llm_gen/image_generate/",
      req,
      this.imageTimeoutMs,
    );
  }

  /**
   * 调用视频生成接口，返回任务信息。
   * 注意这里只提交任务，不同步等待最终视频结果。
   */
  async generateVideo(req: GenerateVideoRequest): Promise<OpenAPIResponse<GenerateVideoResponseData>> {
    return this.postJson<OpenAPIResponse<GenerateVideoResponseData>>("/dy_open_api/ai_platform/llm_gen/video_generate/", req);
  }

  /**
   * 查询视频任务状态。
   * 本地服务如果封装 `/api/ai-platform/query-video-task`，请求体可直接按 `QueryVideoTaskRequest` 接收。
   */
  async queryVideoTask(req: QueryVideoTaskRequest): Promise<OpenAPIResponse<QueryVideoTaskResponseData>> {
    return this.postJson<OpenAPIResponse<QueryVideoTaskResponseData>>("/dy_open_api/ai_platform/llm_gen/query_video_task/", req);
  }

  async waitVideoTask(
    req: QueryVideoTaskRequest,
    options?: { intervalMs?: number; timeoutMs?: number },
  ) {
    const intervalMs = options?.intervalMs ?? 2_000;
    const timeoutMs = options?.timeoutMs ?? 120_000;
    const startedAt = Date.now();

    while (true) {
      const result = await this.queryVideoTask(req);
      const status = result?.data?.Status;

      if (status === "succeeded" || status === "failed" || status === "cancelled") {
        return result;
      }
      if (Date.now() - startedAt > timeoutMs) {
        throw new Error("video_task_poll_timeout");
      }
      await sleep(intervalMs);
    }
  }

  /**
   * 调用 AI 平台 `stream_generate` 接口。
   *
   * 如果你在项目里实现本地 `/api/ai-platform/stream` 控制器或 route：
   * 1. 请求体可直接按 `StreamGenerateRequest` 接收
   * 2. 向前端返回 SSE 时，除了 `Content-Type: text/event-stream` 等常规 header，
   *    还要补 `X-Accel-Buffering: no`
   * 3. 下游流式请求超时默认设置为 120s，避免模型首帧或长回答被默认短超时中断
   */
  async *streamGenerate(req: StreamGenerateRequest): AsyncGenerator<AIPlatformEvent> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.streamTimeoutMs);

    try {
      const response = await fetch(`${this.gatewayOrigin}/dy_open_api/ai_platform/llm_gen/stream_generate/`, {
        method: "POST",
        headers: this.buildStreamHeaders(),
        body: JSON.stringify(req),
        signal: controller.signal,
      });

      if (!response.ok || !response.body) {
        throw new Error(`stream_request_failed:${response.status}`);
      }

      for await (const event of parseSSEStream(response.body)) {
        console.log("[AIPlatformStream] chunk:", {
          id: event.id,
          event: event.event,
          data: event.data,
          payload: event.payload,
        });
        yield event;
      }
    } finally {
      clearTimeout(timer);
    }
  }

  private async postJson<T>(path: string, body: unknown, timeoutMs = this.timeoutMs): Promise<T> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetch(`${this.gatewayOrigin}${path}`, {
        method: "POST",
        headers: this.buildHeaders(),
        body: JSON.stringify(body),
        signal: controller.signal,
      });
      const text = await response.text();
      // 先把 HTTP body 字符串解析成 OpenAPI 业务响应；后续读取路径才是 `data.ImageUrls` / `data.TaskId`。
      const data = text ? (JSON.parse(text) as T) : null;

      if (!response.ok) {
        throw new Error(`request_failed:${response.status}`);
      }
      return data as T;
    } finally {
      clearTimeout(timer);
    }
  }

  private buildHeaders() {
    return {
      "content-type": "application/json",
      ...(this.appEnv === "DEV" && this.accessToken ? { "access-token": this.accessToken } : {}),
      ...this.defaultHeaders,
    };
  }

  private buildStreamHeaders() {
    return {
      accept: "text/event-stream",
      ...this.buildHeaders(),
    };
  }
}

export async function* parseSSEStream(
  stream: ReadableStream<Uint8Array>,
): AsyncGenerator<AIPlatformEvent> {
  const reader = stream.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }
    buffer += decoder.decode(value, { stream: true });

    const frames = splitSSEChunks(buffer);
    buffer = frames.rest;

    for (const frame of frames.items) {
      const event = toSSEEvent(frame);
      if (event) {
        yield event;
      }
    }
  }

  if (buffer.trim()) {
    const event = toSSEEvent(buffer);
    if (event) {
      yield event;
    }
  }
}

function splitSSEChunks(buffer: string) {
  const items: string[] = [];
  let rest = buffer;

  while (true) {
    const match = rest.match(/\r?\n\r?\n/);
    if (!match || match.index === undefined) {
      break;
    }
    const index = match.index;
    items.push(rest.slice(0, index));
    rest = rest.slice(index + match[0].length);
  }

  return { items, rest };
}

function toSSEEvent(frame: string): AIPlatformEvent | null {
  const event: AIPlatformEvent = { event: "message", data: "" };

  for (const line of frame.replace(/\r\n/g, "\n").split("\n")) {
    if (line.startsWith("id:")) {
      event.id = line.slice(3).trim();
    } else if (line.startsWith("event:")) {
      event.event = line.slice(6).trim();
    } else if (line.startsWith("data:")) {
      event.data += `${line.slice(5).trim()}\n`;
    }
  }

  event.data = event.data.trimEnd();
  if (!event.data && !event.id) {
    return null;
  }
  if (event.data === "[DONE]") {
    event.payload = null;
    return event;
  }
  try {
    event.payload = JSON.parse(event.data) as AIPlatformMessageEventPayload;
  } catch {
    event.payload = null;
  }
  return event;
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
