import OpenAI from 'openai'
import type { LLMProvider, LLMStreamOptions } from './types'

// xAI uses an OpenAI-compatible API
export class XAIProvider implements LLMProvider {
  async *stream(options: LLMStreamOptions): AsyncIterable<string> {
    const client = new OpenAI({
      apiKey: options.apiKey,
      baseURL: 'https://api.x.ai/v1',
    })

    const completion = await client.chat.completions.create({
      model: options.model,
      max_tokens: options.maxTokens ?? 4096,
      stream: true,
      messages: [
        { role: 'system', content: options.systemPrompt },
        ...options.messages.map((m) => ({
          role: m.role as 'user' | 'assistant',
          content: m.content,
        })),
      ],
    })

    for await (const chunk of completion) {
      const text = chunk.choices[0]?.delta?.content
      if (text) yield text
    }
  }
}
