import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { ExecutionStatus, RoutineStatus, TriggerType } from "@/types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDuration(ms: number): string {
  if (ms < 1000) return `${ms}ms`
  if (ms < 60000) return `${(ms / 1000).toFixed(1)}s`
  return `${Math.floor(ms / 60000)}m ${Math.floor((ms % 60000) / 1000)}s`
}

export function formatCost(cost: number): string {
  if (cost === 0) return "$0.00"
  if (cost < 0.001) return `$${cost.toFixed(6)}`
  return `$${cost.toFixed(4)}`
}

export function formatTokens(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`
  return n.toString()
}

export function formatRelativeTime(dateStr: string): string {
  const date = new Date(dateStr)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)
  if (minutes < 1) return "just now"
  if (minutes < 60) return `${minutes}m ago`
  if (hours < 24) return `${hours}h ago`
  return `${days}d ago`
}

export function formatDateTime(dateStr: string): string {
  return new Date(dateStr).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

export function getStatusColor(status: RoutineStatus | ExecutionStatus): string {
  const map: Record<string, string> = {
    active: "text-emerald-600",
    success: "text-emerald-600",
    paused: "text-amber-500",
    queued: "text-blue-500",
    retrying: "text-amber-500",
    error: "text-red-500",
    failed: "text-red-500",
    running: "text-blue-500",
    draft: "text-zinc-400",
  }
  return map[status] ?? "text-zinc-500"
}

export function getStatusDot(status: RoutineStatus | ExecutionStatus): string {
  const map: Record<string, string> = {
    active: "bg-emerald-500",
    success: "bg-emerald-500",
    paused: "bg-amber-400",
    queued: "bg-blue-400",
    retrying: "bg-amber-400",
    error: "bg-red-500",
    failed: "bg-red-500",
    running: "bg-blue-500",
    draft: "bg-zinc-300",
  }
  return map[status] ?? "bg-zinc-400"
}

export function getTriggerLabel(trigger: TriggerType): string {
  const map: Record<TriggerType, string> = {
    cron: "Cron",
    webhook: "Webhook",
    manual: "Manual",
    api: "API",
  }
  return map[trigger]
}

export function calcCost(inputTokens: number, outputTokens: number): number {
  return (inputTokens * 3 + outputTokens * 15) / 1_000_000
}
