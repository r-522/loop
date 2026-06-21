"use client"

import { useState } from "react"
import { Eye, EyeOff, Save, RefreshCw, Plus } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

function SecretInput({
  id,
  label,
  placeholder,
}: {
  id: string
  label: string
  placeholder: string
}) {
  const [show, setShow] = useState(false)
  return (
    <div className="space-y-1.5">
      {label && (
        <Label htmlFor={id} className="text-sm text-zinc-700">
          {label}
        </Label>
      )}
      <div className="relative">
        <Input
          id={id}
          type={show ? "text" : "password"}
          placeholder={placeholder}
          className="pr-10 font-mono text-sm"
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 transition-colors"
        >
          {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
    </div>
  )
}

function Section({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-sm font-medium text-zinc-900">{title}</h3>
        {description && (
          <p className="text-xs text-zinc-400 mt-0.5">{description}</p>
        )}
      </div>
      <div className="border border-zinc-200 rounded-lg p-4 space-y-4">
        {children}
      </div>
    </div>
  )
}

export default function SettingsPage() {
  return (
    <div className="flex flex-col flex-1">
      <Header title="Settings" />
      <div className="p-6 max-w-2xl space-y-8">
        <Section
          title="Claude API"
          description="Connect your Anthropic API key to enable routine execution."
        >
          <SecretInput
            id="claude-key"
            label="API Key"
            placeholder="sk-ant-api03-..."
          />
          <div className="space-y-1.5">
            <Label className="text-sm text-zinc-700">Default Model</Label>
            <Select defaultValue="claude-sonnet-4-6">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="claude-sonnet-4-6">
                  claude-sonnet-4-6
                </SelectItem>
                <SelectItem value="claude-haiku-4-5-20251001">
                  claude-haiku-4-5
                </SelectItem>
                <SelectItem value="claude-opus-4-8">claude-opus-4-8</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex justify-end">
            <Button size="sm">
              <Save className="w-3.5 h-3.5 mr-1.5" />
              Save
            </Button>
          </div>
        </Section>

        <Section
          title="Webhook"
          description="Receive external triggers via HTTP webhook."
        >
          <SecretInput
            id="webhook-secret"
            label="Webhook Secret"
            placeholder="whsec_..."
          />
          <div className="space-y-1.5">
            <Label className="text-sm text-zinc-700">Endpoint URL</Label>
            <div className="flex items-center gap-2">
              <Input
                readOnly
                value="https://loop.app/api/webhook"
                className="font-mono text-xs text-zinc-500 bg-zinc-50"
              />
              <Button variant="outline" size="sm">
                Copy
              </Button>
            </div>
          </div>
          <div className="flex justify-end">
            <Button size="sm">
              <Save className="w-3.5 h-3.5 mr-1.5" />
              Save
            </Button>
          </div>
        </Section>

        <Section
          title="GitHub"
          description="Connect GitHub to enable repository access and PR integration."
        >
          <SecretInput
            id="github-token"
            label="Personal Access Token"
            placeholder="ghp_..."
          />
          <div className="space-y-1.5">
            <Label className="text-sm text-zinc-700">Default Organization</Label>
            <Input placeholder="your-org" className="font-mono text-sm" />
          </div>
          <div className="flex justify-end">
            <Button size="sm">
              <Save className="w-3.5 h-3.5 mr-1.5" />
              Save
            </Button>
          </div>
        </Section>

        <Section
          title="Vercel Cron"
          description="Configure Vercel Cron for scheduled routine execution."
        >
          <SecretInput
            id="vercel-token"
            label="Vercel Token"
            placeholder="..."
          />
          <div className="space-y-1.5">
            <Label className="text-sm text-zinc-700">Cron Secret</Label>
            <div className="flex items-center gap-2">
              <Input
                type="password"
                placeholder="Random secret for cron verification"
                className="font-mono text-sm"
              />
              <Button variant="outline" size="icon">
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <div className="flex justify-end">
            <Button size="sm">
              <Save className="w-3.5 h-3.5 mr-1.5" />
              Save
            </Button>
          </div>
        </Section>

        <Section
          title="Environment Variables"
          description="Shared environment variables available to all routines."
        >
          <div className="space-y-2">
            {[
              { key: "NODE_ENV", value: "production" },
              { key: "APP_URL", value: "https://loop.app" },
            ].map(({ key, value }) => (
              <div key={key} className="flex items-center gap-2">
                <Input
                  defaultValue={key}
                  className="font-mono text-xs w-44 shrink-0"
                />
                <Input
                  defaultValue={value}
                  className="font-mono text-xs flex-1"
                />
                <Badge
                  variant="outline"
                  className="text-xs text-zinc-400 shrink-0"
                >
                  shared
                </Badge>
              </div>
            ))}
            <Button
              variant="outline"
              size="sm"
              className="w-full border-dashed text-zinc-400"
            >
              <Plus className="w-3.5 h-3.5 mr-1.5" />
              Add Variable
            </Button>
          </div>
        </Section>
      </div>
    </div>
  )
}
