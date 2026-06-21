import { cn, getStatusColor, getStatusDot } from "@/lib/utils"
import type { ExecutionStatus, RoutineStatus } from "@/types"

export function StatusBadge({
  status,
}: {
  status: RoutineStatus | ExecutionStatus
}) {
  return (
    <span
      className={cn(
        "flex items-center gap-1.5 text-xs font-medium capitalize",
        getStatusColor(status)
      )}
    >
      <span className={cn("w-1.5 h-1.5 rounded-full", getStatusDot(status))} />
      {status}
    </span>
  )
}
