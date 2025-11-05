export type AgentRole =
  | 'PRODUCT_MANAGER'
  | 'ARCHITECT'
  | 'STAFF_ENGINEER'
  | 'PRODUCT_OWNER'
  | 'TEAM_LEAD'
  | 'TEAM_MEMBER'
  | 'DELIVERY_OWNER'

export type AgentStatus = 'pending' | 'running' | 'completed' | 'error'

export type RFEPhase = 'PENDING' | 'RUNNING' | 'REVIEW' | 'APPROVED' | 'REJECTED' | 'ERROR'

export type AgentStep = {
  step: number
  role: AgentRole
  status: AgentStatus
  startTime?: string
  completionTime?: string
  output?: string
}

export type JiraMetadata = {
  key: string
  status: string
  priority: string
  assignee: string
  reporter: string
  labels: string[]
  sprint: string
  storyPoints: number
  epic: string
}

export type RFEWorkflow = {
  id: string
  name: string
  projectName: string
  description: string
  phase: RFEPhase
  createdAt: string
  startTime?: string
  completionTime?: string
  agentSteps: AgentStep[]
  currentStep: number
  jira?: JiraMetadata
  technicalDetails?: {
    architecture: string
    dependencies: string[]
    testingStrategy: string
    securityConsiderations: string
  }
}

export type CompletedSession = {
  id: string
  name: string
  projectName: string
  completionTime: string
  summary: string
}

export type AgentActivity = {
  id: string
  timestamp: string
  agentRole: AgentRole
  action: string
  target: string
  projectName: string
}

export type PendingAction = {
  id: string
  type: string
  title: string
  description: string
  createdAt: string
  priority: number
  link: string
}

export type ProductivityMetrics = {
  period: string
  sessionsCompleted: number
  rfesApproved: number
  linesOfCode: number
  prsCreated: number
  avgSessionDuration: number
  trends: {
    sessionsChange: number
    rfesChange: number
    productivityChange: number
  }
}

export type SessionType = {
  id: string
  name: string
  icon: string
  description: string
  color: string
  examples: string[]
}

export type SessionTemplate = {
  id: string
  sessionTypeId: string
  name: string
  description: string
  prompt: string
  config: {
    model: string
    timeout: number
    interactive: boolean
  }
}

export type SessionMessage = {
  id: string
  sender: 'user' | 'agent'
  text: string
  timestamp: string
}

export type SessionPhase = 'creating' | 'running' | 'paused' | 'completed' | 'error'

export type ActiveSession = {
  id: string
  name: string
  projectName: string
  sessionType: string
  phase: SessionPhase
  startTime: string
  progress: number
  currentTask: string
  messages: SessionMessage[]
}
