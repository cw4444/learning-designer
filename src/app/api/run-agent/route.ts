import { NextRequest } from 'next/server'
import { createProvider } from '@/lib/llm/factory'
import { agentRegistry } from '@/lib/agents'
import type { RunAgentRequest, SSEEvent } from '@/lib/agents/types'

function sseChunk(event: SSEEvent): string {
  return `data: ${JSON.stringify(event)}\n\n`
}

export async function POST(request: NextRequest) {
  const encoder = new TextEncoder()

  const stream = new ReadableStream({
    async start(controller) {
      const enqueue = (event: SSEEvent) => {
        controller.enqueue(encoder.encode(sseChunk(event)))
      }

      try {
        const body: RunAgentRequest = await request.json()

        const { agentId, brief, providerName, apiKey, model } = body

        if (!agentId || !brief || !providerName || !apiKey || !model) {
          enqueue({ type: 'error', message: 'Missing required fields.' })
          controller.close()
          return
        }

        const agent = agentRegistry[agentId]
        if (!agent) {
          enqueue({ type: 'error', message: `Unknown agent: ${agentId}` })
          controller.close()
          return
        }

        const provider = createProvider(providerName)

        for await (const chunk of provider.stream({
          provider: providerName,
          apiKey,
          model,
          systemPrompt: agent.systemPrompt,
          messages: [{ role: 'user', content: agent.userPromptTemplate(brief) }],
          maxTokens: 4096,
        })) {
          enqueue({ type: 'chunk', text: chunk })
        }

        enqueue({ type: 'done' })
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'An unexpected error occurred.'
        // Avoid leaking raw stack traces — surface a user-friendly message
        const safe =
          message.includes('401') || message.includes('Unauthorized') || message.includes('authentication')
            ? 'Invalid API key. Please check your key and try again.'
            : message.includes('rate') || message.includes('429')
            ? 'Rate limit reached. Please wait a moment and try again.'
            : message.includes('model') || message.includes('404')
            ? 'Model not found. Check the model name for your chosen provider.'
            : 'Something went wrong contacting the AI provider. Please check your key and model name.'
        enqueue({ type: 'error', message: safe })
      } finally {
        controller.close()
      }
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    },
  })
}
