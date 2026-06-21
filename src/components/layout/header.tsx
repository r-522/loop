"use client"

import { Search } from "lucide-react"
import { useCommandPalette } from "@/components/command-palette"

export function Header({ title }: { title: string }) {
  const { open } = useCommandPalette()
  return (
    <header className="h-14 border-b border-zinc-200 bg-white flex items-center justify-between px-6 shrink-0">
      <h1 className="text-sm font-medium text-zinc-900">{title}</h1>
      <button
        onClick={open}
        className="flex items-center gap-2 text-xs text-zinc-400 border border-zinc-200 rounded-md px-3 py-1.5 hover:border-zinc-300 hover:text-zinc-600 transition-colors duration-100"
      >
        <Search className="w-3 h-3" />
        <span>Search...</span>
        <kbd className="ml-2 text-[10px] font-mono border border-zinc-200 rounded px-1 py-0.5 bg-zinc-50">
          ⌘K
        </kbd>
      </button>
    </header>
  )
}
