'use client'

import { useState } from 'react'
import { AgentPanel } from './AgentPanel'
import { AGENT_ORDER, agentRegistry } from '@/lib/agents'
import type { AgentId } from '@/lib/agents/types'

type AgentStatus = 'idle' | 'running' | 'done' | 'error'

interface AgentState {
  text: string
  status: AgentStatus
  error?: string
}

interface Props {
  agents: Record<AgentId, AgentState>
}

const STATUS_INDICATOR: Record<AgentStatus, string> = {
  idle:    'bg-gray-200',
  running: 'bg-brand-400 animate-pulse',
  done:    'bg-green-400',
  error:   'bg-red-400',
}

export function AgentTabs({ agents }: Props) {
  const [activeTab, setActiveTab] = useState<AgentId>(AGENT_ORDER[0])

  return (
    <div>
      {/* Tab bar */}
      <div className="flex gap-1 border-b border-gray-200 mb-4 overflow-x-auto">
        {AGENT_ORDER.map((id) => {
          const agent = agentRegistry[id]
          const state = agents[id]
          const isActive = activeTab === id
          return (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors
                ${isActive
                  ? 'border-brand-600 text-brand-700'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
            >
              <span
                className={`w-2 h-2 rounded-full flex-shrink-0 ${STATUS_INDICATOR[state.status]}`}
              />
              {agent.label}
              {state.status === 'done' && (
                <span className="text-green-500 text-xs">✓</span>
              )}
            </button>
          )
        })}
      </div>

      {/* Active panel */}
      <AgentPanel
        text={agents[activeTab].text}
        status={agents[activeTab].status}
        error={agents[activeTab].error}
      />
    </div>
  )
}

export type { AgentState, AgentStatus }
