import { GoogleGenerativeAI } from '@google/generative-ai'
import type { LLMProvider, LLMStreamOptions } from './types'

export class GeminiProvider implements LLMProvider {
  async *stream(options: LLMStreamOptions): AsyncIterable<string> {
    const genAI = new GoogleGenerativeAI(options.apiKey)
    const model = genAI.getGenerativeModel({
      model: options.model,
      systemInstruction: options.systemPrompt,
    })

    const contents = options.messages.map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }))

    const result = await model.generateContentStream({ contents })

    for await (const chunk of result.stream) {
      const text = chunk.text()
      if (text) yield text
    }
  }
}
