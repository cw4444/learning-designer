import type { LLMProvider, ProviderName } from './types'
import { AnthropicProvider } from './anthropic'
import { OpenAIProvider } from './openai'
import { GeminiProvider } from './gemini'
import { XAIProvider } from './xai'

export function createProvider(name: ProviderName): LLMProvider {
  switch (name) {
    case 'anthropic': return new AnthropicProvider()
    case 'openai':    return new OpenAIProvider()
    case 'gemini':    return new GeminiProvider()
    case 'xai':       return new XAIProvider()
    default: throw new Error(`Unknown provider: ${name}`)
  }
}
