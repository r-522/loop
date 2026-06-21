import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Play, Pause, Copy, Clock, Globe, GitBranch, Webhook } from 'lucide-react'
import { Header } from '@/components/layout/header'
import { StatusBadge } from '@/components/status-badge'
import { TriggerBadge } from '@/components/trigger-badge'
import { getRoutine, getExecutions } from '@/lib/actions'
import { formatRelativeTime, formatDateTime, formatDuration, formatCost, formatTokens } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table'

export default async function RoutineDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const [routine, executions] = await Promise.all([
    getRoutine(id),
    getExecutions(id),
  ])

  if (!routine) notFound()

  return (
    <div>
      <Header title={routine.name} />
      <div className="p-6 space-y-6">
        {/* Breadcrumb + Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-zinc-400 hover:text-zinc-600 transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-semibold text-zinc-900">{routine.name}</h2>
                <StatusBadge status={routine.status} />
                <Badge variant="outline" className="text-xs">v{routine.version}</Badge>
              </div>
              <p className="text-sm text-zinc-400 mt-0.5">{routine.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <TriggerBadge type={routine.triggerType} />
            <Button variant="outline" size="sm">
              <Pause className="w-3.5 h-3.5 mr-1.5" />
              Pause
            </Button>
            <Button size="sm">
              <Play className="w-3.5 h-3.5 mr-1.5" />
              Run Now
            </Button>
          </div>
        </div>

        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="prompt">Prompt</TabsTrigger>
            <TabsTrigger value="history">History ({executions.length})</TabsTrigger>
            <TabsTrigger value="logs">Logs</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="border border-zinc-200 rounded-lg p-4 space-y-3">
                <h3 className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Configuration</h3>
                <div className="space-y-2 text-sm">
                  <Row label="Model" value={<code className="font-mono text-xs">{routine.model}</code>} />
                  <Row label="Max Tokens" value={routine.maxTokens.toLocaleString()} />
                  <Row label="Temperature" value={routine.temperature} />
                  <Row label="Environment" value={<Badge variant="outline">{routine.environment}</Badge>} />
                  <Row label="Retry Count" value={routine.retryCount} />
                  <Row label="Retry Delay" value={`${routine.retryDelay / 1000}s`} />
                </div>
              </div>
              <div className="border border-zinc-200 rounded-lg p-4 space-y-3">
                <h3 className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Stats</h3>
                <div className="space-y-2 text-sm">
                  <Row label="Total Executions" value={routine.executionCount} />
                  <Row label="Last Run" value={routine.lastRunAt ? formatRelativeTime(routine.lastRunAt) : '—'} />
                  <Row label="Created" value={formatDateTime(routine.createdAt)} />
                  <Row label="Updated" value={formatDateTime(routine.updatedAt)} />
                  <Row label="Tags" value={
                    <div className="flex gap-1 flex-wrap">
                      {routine.tags.map(t => <Badge key={t} variant="secondary" className="text-xs">{t}</Badge>)}
                    </div>
                  } />
                </div>
              </div>
            </div>

            {Object.keys(routine.variables).length > 0 && (
              <div className="border border-zinc-200 rounded-lg p-4">
                <h3 className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-3">Variables</h3>
                <div className="space-y-1">
                  {Object.entries(routine.variables).map(([key, value]) => (
                    <div key={key} className="flex items-center gap-3 text-sm">
                      <code className="font-mono text-xs text-zinc-900 bg-zinc-100 px-2 py-0.5 rounded w-32">
                        {`{{${key}}}`}
                      </code>
                      <span className="text-zinc-400">{value || 'runtime value'}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="border border-zinc-200 rounded-lg p-4">
              <h3 className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-3">Integration</h3>
              <div className="space-y-2">
                {routine.webhookUrl && (
                  <div className="flex items-center gap-2 text-sm">
                    <Webhook className="w-3.5 h-3.5 text-zinc-400" />
                    <span className="text-zinc-500 w-24">Webhook URL</span>
                    <code className="text-xs font-mono text-zinc-700 bg-zinc-50 border border-zinc-200 px-2 py-1 rounded">
                      {routine.webhookUrl}
                    </code>
                    <button className="text-zinc-400 hover:text-zinc-600">
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
                {routine.apiEndpoint && (
                  <div className="flex items-center gap-2 text-sm">
                    <Globe className="w-3.5 h-3.5 text-zinc-400" />
                    <span className="text-zinc-500 w-24">API Endpoint</span>
                    <code className="text-xs font-mono text-zinc-700 bg-zinc-50 border border-zinc-200 px-2 py-1 rounded">
                      {routine.apiEndpoint}
                    </code>
                  </div>
                )}
                {routine.githubRepo && (
                  <div className="flex items-center gap-2 text-sm">
                    <GitBranch className="w-3.5 h-3.5 text-zinc-400" />
                    <span className="text-zinc-500 w-24">GitHub Repo</span>
                    <code className="text-xs font-mono text-zinc-700">{routine.githubRepo}</code>
                  </div>
                )}
                {routine.schedule && (
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-3.5 h-3.5 text-zinc-400" />
                    <span className="text-zinc-500 w-24">Schedule</span>
                    <code className="text-xs font-mono text-zinc-700 bg-zinc-50 border border-zinc-200 px-2 py-1 rounded">
                      {routine.schedule}
                    </code>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="prompt" className="mt-4">
            <div className="border border-zinc-200 rounded-lg overflow-hidden">
              {routine.systemPrompt && (
                <div className="p-4 border-b border-zinc-200 bg-zinc-50">
                  <p className="text-xs font-medium text-zinc-500 mb-2 uppercase tracking-wider">System Prompt</p>
                  <pre className="text-sm text-zinc-700 whitespace-pre-wrap font-mono">{routine.systemPrompt}</pre>
                </div>
              )}
              <div className="p-4">
                <p className="text-xs font-medium text-zinc-500 mb-2 uppercase tracking-wider">User Prompt</p>
                <pre className="text-sm text-zinc-700 whitespace-pre-wrap font-mono">{routine.prompt}</pre>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="history" className="mt-4">
            <div className="border border-zinc-200 rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="bg-zinc-50">
                    <TableHead>Status</TableHead>
                    <TableHead>Started</TableHead>
                    <TableHead className="text-right">Duration</TableHead>
                    <TableHead className="text-right">Tokens</TableHead>
                    <TableHead className="text-right">Cost</TableHead>
                    <TableHead>Trigger</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {executions.map(exec => (
                    <TableRow key={exec.id} className="hover:bg-zinc-50 cursor-pointer">
                      <TableCell><StatusBadge status={exec.status} /></TableCell>
                      <TableCell className="text-sm text-zinc-600">{formatDateTime(exec.startedAt)}</TableCell>
                      <TableCell className="text-right tabular-nums text-sm text-zinc-600">
                        {exec.duration ? formatDuration(exec.duration) : '—'}
                      </TableCell>
                      <TableCell className="text-right tabular-nums text-sm text-zinc-600">
                        {exec.totalTokens > 0 ? formatTokens(exec.totalTokens) : '—'}
                      </TableCell>
                      <TableCell className="text-right tabular-nums text-sm text-zinc-600">
                        {formatCost(exec.cost)}
                      </TableCell>
                      <TableCell><TriggerBadge type={exec.triggerType} /></TableCell>
                    </TableRow>
                  ))}
                  {executions.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center text-zinc-400 py-8 text-sm">
                        No executions yet
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="logs" className="mt-4">
            <div className="border border-zinc-200 rounded-lg p-4 font-mono text-xs space-y-1 bg-zinc-950 text-zinc-300 min-h-40">
              <p className="text-zinc-500">// Select an execution to view logs</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-zinc-500">{label}</span>
      <span className="text-zinc-900">{value}</span>
    </div>
  )
}
