import { Header } from "@/components/layout/header"
import { StatusBadge } from "@/components/status-badge"
import { TriggerBadge } from "@/components/trigger-badge"
import { getExecutions } from "@/lib/actions"
import {
  formatDateTime,
  formatDuration,
  formatCost,
  formatTokens,
} from "@/lib/utils"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

export default async function HistoryPage() {
  const executions = await getExecutions()

  const totalCost = executions.reduce((s, e) => s + e.cost, 0)
  const totalTokens = executions.reduce((s, e) => s + e.totalTokens, 0)
  const durationsWithValues = executions.filter((e) => e.duration)
  const avgDuration =
    durationsWithValues.length > 0
      ? durationsWithValues.reduce((s, e) => s + (e.duration ?? 0), 0) /
        durationsWithValues.length
      : 0

  return (
    <div className="flex flex-col flex-1">
      <Header title="Execution History" />
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Total Executions", value: executions.length.toString() },
            { label: "Total Tokens", value: formatTokens(totalTokens) },
            { label: "Total Cost", value: formatCost(totalCost) },
            { label: "Avg Duration", value: formatDuration(avgDuration) },
          ].map(({ label, value }) => (
            <div key={label} className="border border-zinc-200 rounded-lg p-4">
              <p className="text-xs text-zinc-500 mb-1">{label}</p>
              <p className="text-2xl font-semibold text-zinc-900 tabular-nums">
                {value}
              </p>
            </div>
          ))}
        </div>

        <div className="border border-zinc-200 rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-zinc-50">
                <TableHead>Routine</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Started</TableHead>
                <TableHead className="text-right">Duration</TableHead>
                <TableHead className="text-right">Input</TableHead>
                <TableHead className="text-right">Output</TableHead>
                <TableHead className="text-right">Cost</TableHead>
                <TableHead>Trigger</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {executions.map((exec) => (
                <TableRow
                  key={exec.id}
                  className="hover:bg-zinc-50 transition-colors duration-100"
                >
                  <TableCell>
                    <span className="text-sm font-medium text-zinc-900">
                      {exec.routineName}
                    </span>
                    {exec.retryAttempt > 0 && (
                      <Badge variant="secondary" className="ml-2 text-xs">
                        Retry {exec.retryAttempt}
                      </Badge>
                    )}
                    {exec.error && (
                      <p className="text-xs text-red-500 mt-0.5 truncate max-w-[240px]">
                        {exec.error}
                      </p>
                    )}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={exec.status} />
                  </TableCell>
                  <TableCell className="text-sm text-zinc-600">
                    {formatDateTime(exec.startedAt)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums text-sm text-zinc-600">
                    {exec.duration ? formatDuration(exec.duration) : "—"}
                  </TableCell>
                  <TableCell className="text-right tabular-nums text-sm text-zinc-600">
                    {exec.inputTokens > 0
                      ? formatTokens(exec.inputTokens)
                      : "—"}
                  </TableCell>
                  <TableCell className="text-right tabular-nums text-sm text-zinc-600">
                    {exec.outputTokens > 0
                      ? formatTokens(exec.outputTokens)
                      : "—"}
                  </TableCell>
                  <TableCell className="text-right tabular-nums text-sm text-zinc-600">
                    {formatCost(exec.cost)}
                  </TableCell>
                  <TableCell>
                    <TriggerBadge type={exec.triggerType} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}
