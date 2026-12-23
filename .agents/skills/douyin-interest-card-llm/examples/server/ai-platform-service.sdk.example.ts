/**
 * 默认主路径示例：运行时代码优先通过 npm 包 `@open-dy/ai_coding_sdk/ai_platform_llm`
 * 调用 AI 平台底层模型。
 *
 * 只有在完成 SDK 可用性检查后，确认：
 * 1. 当前项目未安装 `@open-dy/ai_coding_sdk`
 * 2. `@open-dy/ai_coding_sdk/ai_platform_llm` 子路径不可导入
 * 3. 或当前导出能力无法覆盖业务需求
 *
 * 才允许读取 `ai-platform-service.http-fallback.example.ts` 参考手写实现。
 */

import {
  AIPlatformLLMClient,
  generateImage,
  generateVideo,
  queryVideoTask,
  streamGenerate,
  waitVideoTask,
  type AIPlatformCallOptions,
  type AIPlatformEvent,
  type AIPlatformOpenAPIResponse,
  type GenerateImageRequest,
  type GenerateImageResponseData,
  type GenerateRequest,
  type GenerateVideoRequest,
  type GenerateVideoResponseData,
  type QueryVideoTaskRequest,
  type QueryVideoTaskResponseData,
  type StreamGenerateRequest
} from "@open-dy/ai_coding_sdk/ai_platform_llm";
import { callGenerateText } from "./generate-text.sdk.example";

type RequestContext = {
  delegateToken?: string;
  logid?: string;
};

type StreamChunk =
  | { type: "delta"; content: string }
  | { type: "done" }
  | { type: "error"; message: string };

function buildCallOptions(context: RequestContext, timeoutMs?: number): AIPlatformCallOptions {
  return {
    accessToken: context.delegateToken,
    logid: context.logid,
    timeoutMs,
  };
}

function assertOpenAPISuccess<T>(response: AIPlatformOpenAPIResponse<T>): T {
  if (response.err_no !== 0) {
    throw new Error(response.err_msg || "ai_platform_gateway_error");
  }
  return response.data;
}

function normalizeImageUrls(
  response: AIPlatformOpenAPIResponse<GenerateImageResponseData>,
): string[] {
  const data = assertOpenAPISuccess(response);
  const imageUrls = Array.isArray(data.ImageUrls)
    ? data.ImageUrls.filter((item): item is string => typeof item === "string")
      .map(item => item.trim())
      .filter(Boolean)
    : [];

  if (imageUrls.length === 0) {
    throw new Error("image_generate_succeeded_but_no_image_urls");
  }
  return imageUrls;
}

function assertTaskId(
  response: AIPlatformOpenAPIResponse<GenerateVideoResponseData>,
): string {
  const data = assertOpenAPISuccess(response);
  if (!data.TaskId) {
    throw new Error("video_generate_succeeded_but_no_task_id");
  }
  return data.TaskId;
}

export class AIPlatformService {
  private readonly client: AIPlatformLLMClient;

  constructor(private readonly context: RequestContext) {
    this.client = new AIPlatformLLMClient({
      accessToken: context.delegateToken,
      imageTimeoutMs: 120_000,
      streamTimeoutMs: 120_000,
      defaultHeaders: context.logid ? { "x-tt-logid": context.logid } : undefined,
    });
  }

  async generate(req: GenerateRequest) {
    const response = await this.client.generate(req);
    return assertOpenAPISuccess(response);
  }

  // 文本/JSON 业务使用此入口；原 generate() 仍返回完整 data，供工具调用等场景消费。
  async generateText(req: GenerateRequest) {
    return callGenerateText(() => this.client.generate(req));
  }

  async generateImage(req: GenerateImageRequest) {
    const response = await this.client.generateImage(req);
    return normalizeImageUrls(response);
  }

  async generateVideo(req: GenerateVideoRequest) {
    const response = await this.client.generateVideo(req);
    return {
      taskId: assertTaskId(response),
      raw: response,
    };
  }

  async queryVideoTask(req: QueryVideoTaskRequest) {
    const response = await this.client.queryVideoTask(req);
    return assertOpenAPISuccess(response);
  }

  async waitVideoTask(req: QueryVideoTaskRequest) {
    const response = await this.client.waitVideoTask(req, {
      intervalMs: 2_000,
      timeoutMs: 120_000,
    });
    return assertOpenAPISuccess(response);
  }

  async *streamGenerate(req: StreamGenerateRequest): AsyncGenerator<AIPlatformEvent> {
    for await (const event of this.client.streamGenerate(req)) {
      yield event;
    }
  }

  async *streamGenerateChunks(req: StreamGenerateRequest): AsyncGenerator<StreamChunk> {
    for await (const event of this.client.streamGenerate(req)) {
      const chunk = normalizeStreamEvent(event);
      if (chunk) {
        yield chunk;
      }
    }
    yield { type: "done" };
  }
}

/**
 * 便捷函数调用示例。
 * 适合不需要长期复用 client 实例的小型 service。
 */
export async function generateImageOnce(
  req: GenerateImageRequest,
  context: RequestContext,
): Promise<string[]> {
  const response = await generateImage(req, buildCallOptions(context, 120_000));
  return normalizeImageUrls(response);
}

export async function submitVideoTaskOnce(
  req: GenerateVideoRequest,
  context: RequestContext,
): Promise<string> {
  const response = await generateVideo(req, buildCallOptions(context));
  return assertTaskId(response);
}

export async function queryVideoTaskOnce(
  req: QueryVideoTaskRequest,
  context: RequestContext,
): Promise<QueryVideoTaskResponseData> {
  const response = await queryVideoTask(req, buildCallOptions(context));
  return assertOpenAPISuccess(response);
}

export async function waitVideoTaskOnce(
  req: QueryVideoTaskRequest,
  context: RequestContext,
): Promise<QueryVideoTaskResponseData> {
  const response = await waitVideoTask(
    req,
    { intervalMs: 2_000, timeoutMs: 120_000 },
    buildCallOptions(context),
  );
  return assertOpenAPISuccess(response);
}

export async function* streamGenerateOnce(
  req: StreamGenerateRequest,
  context: RequestContext,
): AsyncGenerator<AIPlatformEvent> {
  for await (const event of streamGenerate(req, buildCallOptions(context, 120_000))) {
    yield event;
  }
}

function safeParseEventData(data: string): unknown {
  try {
    return JSON.parse(data) as unknown;
  } catch {
    return null;
  }
}

// 以下小写字段属于流式 Message 事件，非流式文本使用 generateText()。
function readTextFromMessage(message: unknown): string {
  if (!message || typeof message !== "object") {
    return "";
  }

  const record = message as Record<string, unknown>;
  if (typeof record.content === "string" && record.content.trim()) {
    return record.content;
  }

  const parts = Array.isArray(record.parts) ? record.parts : [];
  return parts
    .map((part) => {
      if (!part || typeof part !== "object") {
        return "";
      }
      const value = (part as Record<string, unknown>).text;
      return typeof value === "string" ? value : "";
    })
    .filter(Boolean)
    .join("");
}

function extractDeltaText(event: AIPlatformEvent): string {
  const payloadText = readTextFromMessage(event.payload?.event);
  if (payloadText) {
    return payloadText;
  }

  const parsed = safeParseEventData(event.data);
  if (!parsed || typeof parsed !== "object") {
    return "";
  }

  const payload = (parsed as Record<string, unknown>).payload;
  if (payload && typeof payload === "object") {
    const payloadTextFallback = readTextFromMessage((payload as Record<string, unknown>).event);
    if (payloadTextFallback) {
      return payloadTextFallback;
    }
  }

  const rawEvent = (parsed as Record<string, unknown>).event;
  return readTextFromMessage(rawEvent);
}

function extractErrorMessage(event: AIPlatformEvent): string {
  if (event.payload?.error) {
    return event.payload.error;
  }

  const parsed = safeParseEventData(event.data);
  if (parsed && typeof parsed === "object") {
    const error = (parsed as Record<string, unknown>).error;
    if (typeof error === "string" && error.trim()) {
      return error;
    }
  }

  return "ai_platform_stream_error";
}

function normalizeStreamEvent(event: AIPlatformEvent): StreamChunk | null {
  if (event.event === "error" || event.event === "gateway-error") {
    return { type: "error", message: extractErrorMessage(event) };
  }

  if (event.event === "finish" || event.event === "done") {
    return { type: "done" };
  }

  const content = extractDeltaText(event);
  if (!content) {
    return null;
  }

  return { type: "delta", content };
}

/**
 * SSE 控制器 / route 伪代码：
 *
 * ```ts
 * @Sse('/api/ai-platform/stream')
 * async stream(@Req() req: Request) {
 *   const service = new AIPlatformService({
 *     delegateToken: req.headers['x-dy-delegatetoken'] as string | undefined,
 *     logid: req.headers['x-tt-logid'] as string | undefined,
 *   });
 *
 *   // 真实框架里仍要补:
 *   // Content-Type: text/event-stream
 *   // Cache-Control: no-cache
 *   // X-Accel-Buffering: no
 *   // 不要把 SDK 原始 AIPlatformEvent 直接透给前端聊天 UI。
 *   // 应归一成 { type: 'delta' | 'done' | 'error', ... } 这类业务 chunk。
 *   return service.streamGenerateChunks(req.body);
 * }
 * ```
 */
