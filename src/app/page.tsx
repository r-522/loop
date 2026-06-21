import Link from 'next/link'
import { Plus, Play, MoreHorizontal } from 'lucide-react'
import { Header } from '@/components/layout/header'
import { StatusBadge } from '@/components/status-badge'
import { TriggerBadge } from '@/components/trigger-badge'
import { getRoutines, getExecutions } from '@/lib/actions'
import { formatRelativeTime } from '@/lib/utils'
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'

export default async function DashboardPage() {
  const [routines, executions] = await Promise.all([getRoutines(), getExecutions()])

  const totalRuns = routines.reduce((s, r) => s + r.executionCount, 0)
  const activeCount = routines.filter(r => r.status === 'active').length
  const failedToday = executions.filter(e => e.status === 'failed').length

  return (
    <div>
      <Header title="Dashboard" />
      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: 'Total Routines', value: routines.length },
            { label: 'Active', value: activeCount },
            { label: 'Total Executions', value: totalRuns },
            { label: 'Failed Today', value: failedToday },
          ].map(({ label, value }) => (
            <div key={label} className="border border-zinc-200 rounded-lg p-4">
              <p className="text-xs text-zinc-500 mb-1">{label}</p>
              <p className="text-2xl font-semibold text-zinc-900 tabular-nums">{value}</p>
            </div>
          ))}
        </div>

        {/* Routines Table */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-medium text-zinc-900">Routines</h2>
            <Button asChild size="sm" variant="outline">
              <Link href="/routines/new">
                <Plus className="w-3.5 h-3.5 mr-1.5" />
                New Routine
              </Link>
            </Button>
          </div>
          <div className="border border-zinc-200 rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-zinc-50">
                  <TableHead className="w-[280px]">Name</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Trigger</TableHead>
                  <TableHead>Schedule</TableHead>
                  <TableHead className="text-right">Runs</TableHead>
                  <TableHead>Last Run</TableHead>
                  <TableHead className="w-10" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {routines.map(routine => (
                  <TableRow key={routine.id} className="hover:bg-zinc-50 transition-colors duration-100">
                    <TableCell>
                      <Link
                        href={`/routines/${routine.id}`}
                        className="font-medium text-sm text-zinc-900 hover:underline underline-offset-2"
                      >
                        {routine.name}
                      </Link>
                      <p className="text-xs text-zinc-400 mt-0.5 truncate max-w-[260px]">{routine.description}</p>
                    </TableCell>
                    <TableCell><StatusBadge status={routine.status} /></TableCell>
                    <TableCell><TriggerBadge type={routine.triggerType} /></TableCell>
                    <TableCell>
                      <code className="text-xs text-zinc-500 font-mono">{routine.schedule ?? '—'}</code>
                    </TableCell>
                    <TableCell className="text-right tabular-nums text-sm text-zinc-600">
                      {routine.executionCount}
                    </TableCell>
                    <TableCell className="text-xs text-zinc-400">
                      {routine.lastRunAt ? formatRelativeTime(routine.lastRunAt) : '—'}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="w-7 h-7">
                            <MoreHorizontal className="w-3.5 h-3.5" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link href={`/routines/${routine.id}`}>View Details</Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Play className="w-3.5 h-3.5 mr-2" />
                            Run Now
                          </DropdownMenuItem>
                          <DropdownMenuItem>Duplicate</DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </div>
  )
}
