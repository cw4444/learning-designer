import type { ProviderName } from '../llm/types'

export type AgentId =
  | 'course-builder'
  | 'media-advisor'
  | 'faculty-advisor'
  | 'project-manager'

export interface AgentDefinition {
  id: AgentId
  label: string
  description: string
  systemPrompt: string
  userPromptTemplate: (brief: string) => string
}

export interface RunAgentRequest {
  agentId: AgentId
  brief: string
  providerName: ProviderName
  apiKey: string
  model: string
}

export type SSEEvent =
  | { type: 'chunk'; text: string }
  | { type: 'done' }
  | { type: 'error'; message: string }
