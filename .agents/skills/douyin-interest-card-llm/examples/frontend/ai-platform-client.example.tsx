// @ts-nocheck
// @ts-expect-error 示例文件依赖宿主 Taro 工程的运行时与类型
import { Button, Text, Textarea, View } from '@tarojs/components';
// @ts-expect-error 示例文件依赖宿主 React 运行时与类型
import { useEffect, useRef, useState } from 'react';

type Role = 'system' | 'user' | 'assistant';

interface Message {
	role: Role;
	content: string;
}

interface StreamGenerateRequest {
	messages: Message[];
	modelTenant: string;
	modelKey: string;
	source: number;
	params?: {
		temperature?: number;
		maxTokens?: number;
	};
}

type StreamChunk =
	| { type: 'delta'; content: string }
	| { type: 'done' }
	| { type: 'error'; message: string };

type RawMessage = {
        content?: string;
        parts?: Array<{ text?: string }>;
        reasoning?: string;
};

type RawAIPlatformEvent = {
        event?: string;
        data?: string;
        payload?: {
                event?: RawMessage;
                error?: string;
        } | null;
};

interface StreamHandlers {
	onDelta?(delta: string, fullText: string): void;
	onDone?(fullText: string): void;
	onError?(error: Error): void;
	onClose?(): void;
}

interface StreamTask {
	close(): void;
}

const MINIAPP_CONTAINER_REQUEST_TIMEOUT_MS = 60000;

interface StreamSseOptions {
	url: string;
	method?: string;
	data?: unknown;
	header?: Record<string, unknown>;
	timeout?: number;
	onMessage(frame: string): void;
	onError?(error: Error): void;
	onComplete?(): void;
}

type StreamSse = (option: StreamSseOptions) => Promise<StreamTask>;
type TextareaInputEvent = { detail?: { value?: string } };

function parseStreamChunk(frame: string): StreamChunk | null {
	try {
                const parsed = JSON.parse(frame) as StreamChunk | RawAIPlatformEvent;
                if ('type' in parsed) {
                        return parsed;
                }
                return normalizeRawAIPlatformEvent(parsed);
	} catch {
		return null;
	}
}

function readMessageText(message?: RawMessage): string {
        if (!message) {
                return '';
        }
        if (typeof message.content === 'string' && message.content.trim()) {
                return message.content;
        }
        return Array.isArray(message.parts)
                ? message.parts
                                  .map((item) => (typeof item?.text === 'string' ? item.text : ''))
                                  .filter(Boolean)
                                  .join('')
                : '';
}

function normalizeRawAIPlatformEvent(event: RawAIPlatformEvent): StreamChunk | null {
        if (event.event === 'error' || event.event === 'gateway-error') {
                return {
                        type: 'error',
                        message: event.payload?.error || 'ai_platform_stream_error'
                };
        }

        if (event.event === 'finish' || event.event === 'done') {
                return { type: 'done' };
        }

        const textFromPayload = readMessageText(event.payload?.event);
        if (textFromPayload) {
                return { type: 'delta', content: textFromPayload };
        }

        if (typeof event.data === 'string' && event.data.trim()) {
                try {
                        const parsedData = JSON.parse(event.data) as {
                                payload?: { event?: RawMessage; error?: string };
                                event?: RawMessage;
                                error?: string;
                        };
                        const text =
                                readMessageText(parsedData.payload?.event) ||
                                readMessageText(parsedData.event);
                        if (text) {
                                return { type: 'delta', content: text };
                        }
                        if (typeof parsedData.error === 'string' && parsedData.error.trim()) {
                                return { type: 'error', message: parsedData.error };
                        }
                        if (typeof parsedData.payload?.error === 'string' && parsedData.payload.error.trim()) {
                                return { type: 'error', message: parsedData.payload.error };
                        }
                } catch {
                        return null;
                }
        }

        return null;
}

export async function streamGenerate(
	streamSse: StreamSse,
	request: StreamGenerateRequest,
	handlers: StreamHandlers = {}
): Promise<StreamTask> {
	let fullText = '';
	let finished = false;

	const task = await streamSse({
		url: '/api/ai-platform/stream',
		method: 'POST',
		// 小程序 Cloud.callContainer 的 params.init.timeout 最大为 60s；更长耗时应由服务端承接。
		timeout: MINIAPP_CONTAINER_REQUEST_TIMEOUT_MS,
		data: request,
		onMessage(frame) {
			const chunk = parseStreamChunk(frame);
			if (!chunk) {
				return;
			}

			switch (chunk.type) {
				case 'delta':
					fullText += chunk.content;
					handlers.onDelta?.(chunk.content, fullText);
					return;
				case 'done':
					finished = true;
					handlers.onDone?.(fullText);
					return;
				case 'error':
					finished = true;
					handlers.onError?.(new Error(chunk.message));
					return;
			}
		},
		onComplete() {
			if (!finished) {
				handlers.onDone?.(fullText);
			}
			handlers.onClose?.();
		},
		onError(error) {
			finished = true;
			handlers.onError?.(error);
		}
	});

	return {
		close() {
			finished = true;
			task.close();
		}
	};
}

export async function demoRunStreamGenerate(streamSse: StreamSse) {
	let answer = '';

	const task = await streamGenerate(
		streamSse,
		{
			modelTenant: 'demo_tenant',
			modelKey: 'demo_model',
			source: 1,
			messages: [
				{
					role: 'user',
					content: '请用三句话介绍流式 SSE 的前端接入方式'
				}
			],
			params: {
				temperature: 0.7
			}
		},
		{
                          onDelta(delta, fullText) {
				answer = fullText;
                                  console.log('assistant delta:', delta);
                                  console.log('assistant answer:', answer);
			},
			onDone(fullText) {
				console.log('stream done:', fullText);
			},
			onError(error) {
				console.error('stream error:', error.message);
			},
			onClose() {
				console.log('stream closed');
			}
		}
	);

	return task;
}

interface DemoPageProps {
	streamSse: StreamSse;
}

export function AIPlatformStreamDemoPage({ streamSse }: DemoPageProps) {
	const [prompt, setPrompt] = useState(
		'请用三句话介绍流式 SSE 的前端接入方式'
	);
	const [answer, setAnswer] = useState('');
	const [errorMessage, setErrorMessage] = useState('');
	const [isStreaming, setIsStreaming] = useState(false);
	const streamTaskRef = useRef<StreamTask | null>(null);

	useEffect(() => {
		return () => {
			streamTaskRef.current?.close();
			streamTaskRef.current = null;
		};
	}, []);

	const stopStream = () => {
		streamTaskRef.current?.close();
		streamTaskRef.current = null;
		setIsStreaming(false);
	};

	const startStream = async () => {
		const content = prompt.trim();
		if (!content || isStreaming) {
			return;
		}

		stopStream();
		setAnswer('');
		setErrorMessage('');
		setIsStreaming(true);

		try {
			streamTaskRef.current = await streamGenerate(
				streamSse,
				{
					modelTenant: 'demo_tenant',
					modelKey: 'demo_model',
					source: 1,
					messages: [
						{
							role: 'user',
							content
						}
					],
					params: {
						temperature: 0.7
					}
				},
				{
					onDelta(_, fullText) {
						setAnswer(fullText);
					},
					onDone(fullText) {
						setAnswer(fullText);
					},
					onError(error) {
						setErrorMessage(error.message);
						setIsStreaming(false);
						streamTaskRef.current = null;
					},
					onClose() {
						setIsStreaming(false);
						streamTaskRef.current = null;
					}
				}
			);
		} catch (error) {
			setIsStreaming(false);
			streamTaskRef.current = null;
			setErrorMessage(
				error instanceof Error ? error.message : 'stream_start_failed'
			);
		}
	};

	return (
		<View className="min-h-screen bg-neutral-100 p-4">
			<View className="mx-auto flex max-w-2xl flex-col gap-3 rounded-xl bg-white p-4">
				<Text className="text-lg font-medium text-neutral-900">
					AI Platform 流式对话 Demo
				</Text>
                                  <Text className="text-xs leading-5 text-neutral-500">
                                          前端只消费服务端归一后的文本 delta；不要把原始 SSE 事件对象直接展示到聊天气泡。
                                  </Text>
				<Textarea
					className="min-h-28 rounded-lg bg-neutral-100 p-3 text-sm text-neutral-900"
					value={prompt}
					maxlength={1000}
					placeholder="请输入问题"
					onInput={(event: TextareaInputEvent) => {
						setPrompt(event.detail?.value ?? '');
					}}
				/>
				<View className="flex flex-row gap-3">
					<Button
						className="flex-1 rounded-lg bg-black text-sm text-white"
						disabled={isStreaming || !prompt.trim()}
						onClick={startStream}
					>
						{isStreaming ? '生成中...' : '开始流式生成'}
					</Button>
					<Button
						className="flex-1 rounded-lg border border-solid border-neutral-300 bg-white text-sm text-neutral-900"
						disabled={!isStreaming}
						onClick={stopStream}
					>
						停止生成
					</Button>
				</View>
				<View className="min-h-40 rounded-lg bg-neutral-100 p-3">
					<Text className="mb-2 block text-sm font-medium text-neutral-700">
						回答结果
					</Text>
					<Text className="whitespace-pre-wrap text-sm leading-6 text-neutral-900">
						{answer ||
							(isStreaming
								? '正在接收增量内容...'
								: '点击“开始流式生成”后，这里会逐步渲染回答。')}
					</Text>
				</View>
				{errorMessage ? (
					<Text className="text-sm text-red-500">{errorMessage}</Text>
				) : null}
			</View>
		</View>
	);
}

export function createAIPlatformStreamDemoPage(streamSse: StreamSse) {
	return function AIPlatformStreamDemoPageContainer() {
		return <AIPlatformStreamDemoPage streamSse={streamSse} />;
	};
}
