'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Save } from 'lucide-react'
import Link from 'next/link'
import { Header } from '@/components/layout/header'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export default function NewRoutinePage() {
  const router = useRouter()
  const [trigger, setTrigger] = useState('manual')

  return (
    <div>
      <Header title="New Routine" />
      <div className="p-6 max-w-2xl space-y-6">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-zinc-400 hover:text-zinc-600">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <h2 className="text-lg font-semibold text-zinc-900">New Routine</h2>
        </div>

        <div className="space-y-4">
          <div className="border border-zinc-200 rounded-lg p-4 space-y-4">
            <h3 className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Basic Info</h3>
            <div className="space-y-1.5">
              <Label>Name</Label>
              <Input placeholder="e.g. Daily Code Review Summary" />
            </div>
            <div className="space-y-1.5">
              <Label>Description</Label>
              <Input placeholder="What does this routine do?" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Trigger</Label>
                <Select value={trigger} onValueChange={setTrigger}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="manual">Manual</SelectItem>
                    <SelectItem value="cron">Cron Schedule</SelectItem>
                    <SelectItem value="webhook">Webhook</SelectItem>
                    <SelectItem value="api">API</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Environment</Label>
                <Select defaultValue="production">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="production">Production</SelectItem>
                    <SelectItem value="staging">Staging</SelectItem>
                    <SelectItem value="development">Development</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            {trigger === 'cron' && (
              <div className="space-y-1.5">
                <Label>Cron Expression</Label>
                <Input placeholder="0 9 * * 1-5" className="font-mono" />
                <p className="text-xs text-zinc-400">Runs at 9 AM on weekdays</p>
              </div>
            )}
          </div>

          <div className="border border-zinc-200 rounded-lg p-4 space-y-4">
            <h3 className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Prompt</h3>
            <div className="space-y-1.5">
              <Label>System Prompt</Label>
              <Textarea placeholder="You are a..." rows={3} className="font-mono text-sm" />
            </div>
            <div className="space-y-1.5">
              <Label>User Prompt</Label>
              <Textarea
                placeholder="Use {{variable}} syntax for dynamic values"
                rows={8}
                className="font-mono text-sm"
              />
            </div>
          </div>

          <div className="border border-zinc-200 rounded-lg p-4 space-y-4">
            <h3 className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Model Config</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <Label>Model</Label>
                <Select defaultValue="claude-sonnet-4-6">
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="claude-sonnet-4-6">claude-sonnet-4-6</SelectItem>
                    <SelectItem value="claude-haiku-4-5">claude-haiku-4-5</SelectItem>
                    <SelectItem value="claude-opus-4-5">claude-opus-4-5</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Max Tokens</Label>
                <Input type="number" defaultValue="4096" />
              </div>
              <div className="space-y-1.5">
                <Label>Temperature</Label>
                <Input type="number" defaultValue="0.3" step="0.1" min="0" max="1" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2">
          <Button variant="outline" asChild>
            <Link href="/">Cancel</Link>
          </Button>
          <Button onClick={() => router.push('/')}>
            <Save className="w-3.5 h-3.5 mr-1.5" />
            Create Routine
          </Button>
        </div>
      </div>
    </div>
  )
}
