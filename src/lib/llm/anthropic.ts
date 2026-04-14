import Anthropic from '@anthropic-ai/sdk'
import type { LLMProvider, LLMStreamOptions } from './types'

export class AnthropicProvider implements LLMProvider {
  async *stream(options: LLMStreamOptions): AsyncIterable<string> {
    const client = new Anthropic({ apiKey: options.apiKey })

    const stream = client.messages.stream({
      model: options.model,
      max_tokens: options.maxTokens ?? 4096,
      system: options.systemPrompt,
      messages: options.messages.map((m) => ({
        role: m.role,
        content: m.content,
      })),
    })

    for await (const event of stream) {
      if (
        event.type === 'content_block_delta' &&
        event.delta.type === 'text_delta'
      ) {
        yield event.delta.text
      }
    }
  }
}
