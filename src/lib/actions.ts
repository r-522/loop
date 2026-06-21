"use server"

import type { Routine, Execution } from "@/types"
import { mockExecutions, mockRoutines } from "./mock-data"

export async function getRoutines(): Promise<Routine[]> {
  return mockRoutines
}

export async function getRoutine(id: string): Promise<Routine | null> {
  return mockRoutines.find((r) => r.id === id) ?? null
}

export async function getExecutions(routineId?: string): Promise<Execution[]> {
  if (routineId) return mockExecutions.filter((e) => e.routineId === routineId)
  return mockExecutions
}

export async function getExecution(id: string): Promise<Execution | null> {
  return mockExecutions.find((e) => e.id === id) ?? null
}
