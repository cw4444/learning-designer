import type { AgentId, AgentDefinition } from './types'
import { courseBuilderAgent } from './course-builder'
import { mediaAdvisorAgent } from './media-advisor'
import { facultyAdvisorAgent } from './faculty-advisor'
import { projectManagerAgent } from './project-manager'

export const agentRegistry: Record<AgentId, AgentDefinition> = {
  'course-builder':   courseBuilderAgent,
  'media-advisor':    mediaAdvisorAgent,
  'faculty-advisor':  facultyAdvisorAgent,
  'project-manager':  projectManagerAgent,
}

export const AGENT_ORDER: AgentId[] = [
  'course-builder',
  'media-advisor',
  'faculty-advisor',
  'project-manager',
]

export type { AgentId, AgentDefinition }
