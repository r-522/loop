import type { TriggerType } from "@/types"
import { getTriggerLabel } from "@/lib/utils"
import { Clock, Webhook, MousePointer, Globe } from "lucide-react"

const icons: Record<TriggerType, React.ElementType> = {
  cron: Clock,
  webhook: Webhook,
  manual: MousePointer,
  api: Globe,
}

export function TriggerBadge({ type }: { type: TriggerType }) {
  const Icon = icons[type]
  return (
    <span className="flex items-center gap-1 text-xs text-zinc-500">
      <Icon className="w-3 h-3" />
      {getTriggerLabel(type)}
    </span>
  )
}
