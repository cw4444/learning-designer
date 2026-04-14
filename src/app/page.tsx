'use client'

import { useState, useCallback } from 'react'
import { ProviderSelector } from '@/components/ProviderSelector'
import { ApiKeyInput } from '@/components/ApiKeyInput'
import { BriefInput } from '@/components/BriefInput'
import { AgentTabs } from '@/components/AgentTabs'
import { ExportButton } from '@/components/ExportButton'
import { AGENT_ORDER, agentRegistry } from '@/lib/agents'
import { DEFAULT_MODELS } from '@/lib/llm/types'
import type { ProviderName } from '@/lib/llm/types'
import type { AgentId } from '@/lib/agents/types'
import type { AgentState } from '@/components/AgentTabs'

type AppPhase = 'setup' | 'running' | 'done'

function makeInitialAgents(): Record<AgentId, AgentState> {
  return Object.fromEntries(
    AGENT_ORDER.map((id) => [id, { text: '', status: 'idle' as const }])
  ) as Record<AgentId, AgentState>
}

export default function Home() {
  // Setup state
  const [provider, setProvider] = useState<ProviderName | null>(null)
  const [model, setModel] = useState('')
  const [apiKey, setApiKey] = useState('')
  const [briefText, setBriefText] = useState('')

  // Run state
  const [phase, setPhase] = useState<AppPhase>('setup')
  const [agents, setAgents] = useState<Record<AgentId, AgentState>>(makeInitialAgents)
  const [currentAgentIndex, setCurrentAgentIndex] = useState(0)

  const canRun = !!provider && !!model.trim() && !!apiKey.trim() && !!briefText.trim()
  const isRunning = phase === 'running'
  const isDone = phase === 'done'

  const completedCount = AGENT_ORDER.filter((id) => agents[id].status === 'done' || agents[id].status === 'error').length

  const updateAgent = useCallback((id: AgentId, patch: Partial<AgentState>) => {
    setAgents((prev) => ({ ...prev, [id]: { ...prev[id], ...patch } }))
  }, [])

  const runAgent = useCallback(
    async (agentId: AgentId): Promise<void> => {
      updateAgent(agentId, { status: 'running', text: '', error: undefined })

      try {
        const res = await fetch('/api/run-agent', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            agentId,
            brief: briefText,
            providerName: provider,
            apiKey,
            model,
          }),
        })

        if (!res.ok || !res.body) {
          throw new Error('Failed to connect to agent.')
        }

        const reader = res.body.getReader()
        const decoder = new TextDecoder()
        let buffer = ''

        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          buffer += decoder.decode(value, { stream: true })
          const parts = buffer.split('\n\n')
          buffer = parts.pop() ?? ''

          for (const part of parts) {
            const line = part.trim()
            if (!line.startsWith('data: ')) continue
            try {
              const event = JSON.parse(line.slice(6))
              if (event.type === 'chunk') {
                setAgents((prev) => ({
                  ...prev,
                  [agentId]: { ...prev[agentId], text: prev[agentId].text + event.text },
                }))
              } else if (event.type === 'done') {
                updateAgent(agentId, { status: 'done' })
              } else if (event.type === 'error') {
                updateAgent(agentId, { status: 'error', error: event.message })
              }
            } catch {
              // skip malformed events
            }
          }
        }

        // Ensure done if stream ended without explicit done event
        setAgents((prev) => {
          if (prev[agentId].status === 'running') {
            return { ...prev, [agentId]: { ...prev[agentId], status: 'done' } }
          }
          return prev
        })
      } catch (err) {
        updateAgent(agentId, {
          status: 'error',
          error: err instanceof Error ? err.message : 'Failed to run agent.',
        })
      }
    },
    [briefText, provider, apiKey, model, updateAgent],
  )

  const handleGenerate = useCallback(async () => {
    if (!canRun) return
    setPhase('running')
    setAgents(makeInitialAgents())
    setCurrentAgentIndex(0)

    // Run agents sequentially to be gentle on rate limits
    for (let i = 0; i < AGENT_ORDER.length; i++) {
      setCurrentAgentIndex(i)
      await runAgent(AGENT_ORDER[i])
    }

    setPhase('done')
  }, [canRun, runAgent])

  const handleStartOver = () => {
    setPhase('setup')
    setAgents(makeInitialAgents())
    setCurrentAgentIndex(0)
    setApiKey('')
    setBriefText('')
  }

  const doneOutputs = Object.fromEntries(
    AGENT_ORDER
      .filter((id) => agents[id].status === 'done' && agents[id].text)
      .map((id) => [id, agents[id].text])
  ) as Partial<Record<AgentId, string>>

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-brand-700">Learning Designer</h1>
            <p className="text-xs text-gray-400 mt-0.5">AI-powered course development automation</p>
          </div>
          {(isRunning || isDone) && (
            <button
              onClick={handleStartOver}
              className="text-sm text-gray-500 hover:text-gray-700 underline"
            >
              Start Over
            </button>
          )}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">

        {/* SETUP PANEL */}
        <div className={`bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-6 transition-opacity ${isRunning || isDone ? 'opacity-50 pointer-events-none' : ''}`}>
          <div>
            <h2 className="text-base font-semibold text-gray-800 mb-1">1. Choose your AI provider</h2>
            <p className="text-sm text-gray-500 mb-3">Select a provider, confirm the model, and paste your API key.</p>
            <ProviderSelector
              selected={provider}
              model={model}
              onProviderChange={(p) => {
                setProvider(p)
                setModel(DEFAULT_MODELS[p])
              }}
              onModelChange={setModel}
            />
          </div>

          {provider && (
            <ApiKeyInput value={apiKey} onChange={setApiKey} />
          )}

          <div>
            <h2 className="text-base font-semibold text-gray-800 mb-1">2. Enter the course brief</h2>
            <p className="text-sm text-gray-500 mb-3">
              Paste any text describing the course — an email, a brief, a programme spec. Or upload a Word document.
            </p>
            <BriefInput
              briefText={briefText}
              onBriefChange={setBriefText}
              disabled={isRunning}
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={!canRun || isRunning}
            className="w-full rounded-xl bg-brand-600 px-6 py-4 text-base font-semibold text-white shadow hover:bg-brand-700 active:bg-brand-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {isRunning ? (
              <span className="flex items-center justify-center gap-2">
                <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
                Generating... (Agent {currentAgentIndex + 1} of {AGENT_ORDER.length})
              </span>
            ) : (
              'Generate All Reports'
            )}
          </button>
        </div>

        {/* PROGRESS BAR */}
        {(isRunning || isDone) && (
          <div>
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>
                {isDone
                  ? `All ${AGENT_ORDER.length} agents complete`
                  : `Running: ${agentRegistry[AGENT_ORDER[currentAgentIndex]]?.label ?? '...'}`}
              </span>
              <span>{completedCount} / {AGENT_ORDER.length}</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div
                className="bg-brand-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${(completedCount / AGENT_ORDER.length) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* RESULTS */}
        {(isRunning || isDone) && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-gray-800">Reports</h2>
              {isDone && Object.keys(doneOutputs).length > 0 && (
                <ExportButton outputs={doneOutputs} />
              )}
            </div>
            <AgentTabs agents={agents} />
          </div>
        )}

      </main>

      <footer className="text-center py-6 text-xs text-gray-300">
        Open source &mdash; MIT licence &mdash; Keys never stored
      </footer>
    </div>
  )
}
