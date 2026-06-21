export type RoutineStatus = "active" | "paused" | "error" | "draft"
export type TriggerType = "cron" | "webhook" | "manual" | "api"
export type ExecutionStatus = "running" | "success" | "failed" | "queued" | "retrying"

export interface Routine {
  id: string
  name: string
  description: string
  status: RoutineStatus
  triggerType: TriggerType
  schedule?: string
  prompt: string
  model: string
  maxTokens: number
  temperature: number
  systemPrompt?: string
  variables: Record<string, string>
  environment: string
  webhookUrl?: string
  apiEndpoint?: string
  githubRepo?: string
  retryCount: number
  retryDelay: number
  createdAt: string
  updatedAt: string
  lastRunAt?: string
  executionCount: number
  tags: string[]
  version: number
}

export interface Execution {
  id: string
  routineId: string
  routineName: string
  status: ExecutionStatus
  startedAt: string
  completedAt?: string
  duration?: number
  inputTokens: number
  outputTokens: number
  totalTokens: number
  cost: number
  output?: string
  error?: string
  model: string
  triggerType: TriggerType
  retryAttempt: number
  metadata: Record<string, unknown>
}

export interface PromptVersion {
  id: string
  routineId: string
  version: number
  prompt: string
  systemPrompt?: string
  createdAt: string
  createdBy: string
  changelog?: string
}

export interface LogEntry {
  id: string
  executionId: string
  timestamp: string
  level: "info" | "warn" | "error" | "debug"
  message: string
  metadata?: Record<string, unknown>
}

export interface Settings {
  claudeApiKey: string
  defaultModel: string
  webhookSecret: string
  githubToken: string
  vercelToken: string
  timezone: string
  retentionDays: number
}
