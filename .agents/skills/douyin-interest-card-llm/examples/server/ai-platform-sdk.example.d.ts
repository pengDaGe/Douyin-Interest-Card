declare module "@open-dy/ai_coding_sdk/ai_platform_llm" {
  export interface AIPlatformCallOptions {
    accessToken?: string;
    logid?: string;
    timeoutMs?: number;
    defaultHeaders?: Record<string, string>;
  }

  export interface AIPlatformLLMClientOptions {
    accessToken?: string;
    timeoutMs?: number;
    imageTimeoutMs?: number;
    streamTimeoutMs?: number;
    defaultHeaders?: Record<string, string>;
    gatewayOrigin?: string;
  }

  export type Role = "system" | "user" | "assistant" | "tool";

  export interface ContentPart {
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
    role: Role;
    content?: string;
    parts?: ContentPart[];
    tool_calls?: ToolCall[];
    tool_call_id?: string;
    tool_name?: string;
    reasoning?: string;
  }

  export interface ModelParams {
    temperature?: number;
    max_tokens?: number;
    top_p?: number;
    stop?: string[];
    frequency_penalty?: number;
    presence_penalty?: number;
    thinking_type?: string;
    reasoning_effort?: string;
  }

  export interface StreamGenerateRequest {
    messages: Message[];
    model_tenant: string;
    model_key: string;
    params?: ModelParams;
    tools?: Array<{ name: string; description: string; parameters: string }>;
    extra?: Record<string, string>;
  }

  export interface GenerateMessage {
    Role: Role;
    Content?: string;
    Parts?: Array<{
      Type: number;
      Text?: string;
      Url?: string;
      Data?: string;
      MimeType?: string;
    }>;
    ToolCalls?: Array<{
      ID: string;
      Name: string;
      Arguments: string;
    }>;
    ToolCallID?: string;
    ToolName?: string;
    Reasoning?: string;
  }

  export interface GenerateModelParams {
    Temperature?: number;
    MaxTokens?: number;
    TopP?: number;
    Stop?: string[];
    FrequencyPenalty?: number;
    PresencePenalty?: number;
    ThinkingType?: string;
    ReasoningEffort?: string;
  }

  export interface GenerateRequest {
    Messages: GenerateMessage[];
    ModelTenant: string;
    ModelKey: string;
    Params?: GenerateModelParams;
    Tools?: Array<{ Name: string; Description: string; Parameters: string }>;
    Extra?: Record<string, string>;
  }

  export interface GenerateImageRequest {
    Prompt: string;
    ModelTenant: string;
    ModelKey: string;
    Source: number;
    ReferenceImages?: string[];
    Size?: string;
    Ratio?: string;
    ImageNum?: number;
    Watermark?: boolean;
    FastMode?: boolean;
    KeepRatio?: boolean;
  }

  export interface GenerateVideoRequest {
    Prompt: string;
    ModelTenant: string;
    ModelKey: string;
    Source: number;
    ReferenceImages?: string[];
    Resolution?: string;
    Ratio?: string;
    Duration?: number;
    FPS?: number;
    Watermark?: boolean;
    Style?: string;
  }

  export interface QueryVideoTaskRequest {
    ModelTenant: string;
    ModelKey: string;
    TaskId: string;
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

  export interface AIPlatformEvent {
    id?: string;
    event: string;
    data: string;
    payload?: AIPlatformMessageEventPayload | null;
  }

  export interface AIPlatformOpenAPIResponse<T> {
    err_no: number;
    err_msg: string;
    log_id?: string;
    data: T;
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
    ImageUrls?: string[];
    [key: string]: unknown;
  }

  export interface GenerateVideoResponseData {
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

  export class AIPlatformLLMClient {
    constructor(options?: AIPlatformLLMClientOptions);
    generate(req: GenerateRequest): Promise<AIPlatformOpenAPIResponse<GenerateResponseData>>;
    generateImage(req: GenerateImageRequest): Promise<AIPlatformOpenAPIResponse<GenerateImageResponseData>>;
    generateVideo(req: GenerateVideoRequest): Promise<AIPlatformOpenAPIResponse<GenerateVideoResponseData>>;
    queryVideoTask(req: QueryVideoTaskRequest): Promise<AIPlatformOpenAPIResponse<QueryVideoTaskResponseData>>;
    waitVideoTask(
      req: QueryVideoTaskRequest,
      options?: { intervalMs?: number; timeoutMs?: number },
    ): Promise<AIPlatformOpenAPIResponse<QueryVideoTaskResponseData>>;
    streamGenerate(req: StreamGenerateRequest): AsyncGenerator<AIPlatformEvent>;
  }

  export function generate(
    req: GenerateRequest,
    options?: AIPlatformCallOptions,
  ): Promise<AIPlatformOpenAPIResponse<GenerateResponseData>>;
  export function generateImage(
    req: GenerateImageRequest,
    options?: AIPlatformCallOptions,
  ): Promise<AIPlatformOpenAPIResponse<GenerateImageResponseData>>;
  export function generateVideo(
    req: GenerateVideoRequest,
    options?: AIPlatformCallOptions,
  ): Promise<AIPlatformOpenAPIResponse<GenerateVideoResponseData>>;
  export function queryVideoTask(
    req: QueryVideoTaskRequest,
    options?: AIPlatformCallOptions,
  ): Promise<AIPlatformOpenAPIResponse<QueryVideoTaskResponseData>>;
  export function waitVideoTask(
    req: QueryVideoTaskRequest,
    waitOptions?: { intervalMs?: number; timeoutMs?: number },
    callOptions?: AIPlatformCallOptions,
  ): Promise<AIPlatformOpenAPIResponse<QueryVideoTaskResponseData>>;
  export function streamGenerate(
    req: StreamGenerateRequest,
    options?: AIPlatformCallOptions,
  ): AsyncGenerator<AIPlatformEvent>;
}
