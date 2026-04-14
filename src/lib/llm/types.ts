export type ProviderName = 'anthropic' | 'openai' | 'gemini' | 'xai'

export interface LLMMessage {
  role: 'user' | 'assistant'
  content: string
}

export interface LLMStreamOptions {
  provider: ProviderName
  apiKey: string
  model: string
  systemPrompt: string
  messages: LLMMessage[]
  maxTokens?: number
}

export interface LLMProvider {
  stream(options: LLMStreamOptions): AsyncIterable<string>
}

export const DEFAULT_MODELS: Record<ProviderName, string> = {
  anthropic: 'claude-opus-4-5',
  openai: 'gpt-4o',
  gemini: 'gemini-2.0-flash',
  xai: 'grok-3',
}

export const PROVIDER_LABELS: Record<ProviderName, string> = {
  anthropic: 'Anthropic',
  openai: 'OpenAI',
  gemini: 'Google Gemini',
  xai: 'xAI',
}
