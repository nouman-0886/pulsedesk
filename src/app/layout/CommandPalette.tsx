import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { CornerDownLeft, Moon, Plus, Search, Sun } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import { allNavItems } from '../navigation'
import { useTheme } from '../theme/theme-context'

type Command = {
  id: string
  label: string
  hint: string
  group: 'Navigate' | 'Actions'
  icon: LucideIcon
  keywords?: string
  run: () => void
}

type CommandPaletteProps = {
  open: boolean
  onClose: () => void
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  if (!open) return null
  // Mounting fresh each time resets the query and selection for free.
  return <PaletteDialog onClose={onClose} />
}

function PaletteDialog({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate()
  const { resolvedTheme, toggleTheme } = useTheme()
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)

  const commands = useMemo<Command[]>(
    () => [
      ...allNavItems.map((item) => ({
        id: item.path,
        label: item.label,
        hint: item.description,
        group: 'Navigate' as const,
        icon: item.icon,
        run: () => navigate(item.path),
      })),
      {
        id: 'new-ticket',
        label: 'Create ticket',
        hint: 'Open the ticket board',
        group: 'Actions',
        icon: Plus,
        keywords: 'new add issue',
        run: () => navigate('/tickets'),
      },
      {
        id: 'toggle-theme',
        label: resolvedTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode',
        hint: 'Change appearance',
        group: 'Actions',
        icon: resolvedTheme === 'dark' ? Sun : Moon,
        keywords: 'theme dark light appearance',
        run: toggleTheme,
      },
    ],
    [navigate, resolvedTheme, toggleTheme],
  )

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands

    // Rank: label starts with query > label contains it > hint/keywords match.
    const score = (command: Command) => {
      const label = command.label.toLowerCase()
      if (label.startsWith(q)) return 3
      if (label.includes(q)) return 2
      if (`${command.hint} ${command.keywords ?? ''}`.toLowerCase().includes(q)) return 1
      return 0
    }

    return commands
      .map((command) => ({ command, rank: score(command) }))
      .filter((entry) => entry.rank > 0)
      .sort((a, b) => b.rank - a.rank)
      .map((entry) => entry.command)
  }, [commands, query])

  const safeIndex = Math.min(activeIndex, Math.max(results.length - 1, 0))

  useEffect(() => {
    inputRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${safeIndex}"]`)
      ?.scrollIntoView({ block: 'nearest' })
  }, [safeIndex])

  const execute = (command?: Command) => {
    if (!command) return
    onClose()
    command.run()
  }

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((safeIndex + 1) % Math.max(results.length, 1))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((safeIndex - 1 + results.length) % Math.max(results.length, 1))
    } else if (event.key === 'Enter') {
      event.preventDefault()
      execute(results[safeIndex])
    } else if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[12vh]" onKeyDown={onKeyDown}>
      <button
        type="button"
        aria-label="Close search"
        onClick={onClose}
        className="pd-overlay-enter absolute inset-0 bg-black/30 backdrop-blur-sm"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="pd-panel-enter pd-glass relative w-full max-w-[560px] overflow-hidden rounded-2xl border border-[var(--border-strong)] shadow-[var(--shadow-lg)]"
      >
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4">
          <Search size={18} className="text-[var(--text-muted)]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActiveIndex(0)
            }}
            placeholder="Search pages and actions…"
            aria-label="Search pages and actions"
            aria-controls="command-results"
            aria-activedescendant={results[safeIndex] ? `cmd-${results[safeIndex].id}` : undefined}
            className="h-14 flex-1 bg-transparent text-[15px] text-[var(--text-primary)] outline-none"
          />
          <kbd className="pd-kbd">Esc</kbd>
        </div>

        <ul id="command-results" ref={listRef} role="listbox" className="max-h-[52vh] overflow-y-auto p-2">
          {results.length === 0 && (
            <li className="px-3 py-10 text-center text-[13px] text-[var(--text-muted)]">
              No results for “{query}”
            </li>
          )}

          {results.map((command, index) => {
            const Icon = command.icon
            const showGroup = !query.trim() && command.group !== results[index - 1]?.group
            const active = index === safeIndex

            return (
              <li key={command.id} role="presentation">
                {showGroup && (
                  <p className="px-3 pb-1.5 pt-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    {command.group}
                  </p>
                )}
                <div
                  id={`cmd-${command.id}`}
                  role="option"
                  aria-selected={active}
                  data-index={index}
                  onMouseMove={() => setActiveIndex(index)}
                  onClick={() => execute(command)}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                    active ? 'bg-[var(--brand-soft)]' : ''
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-lg border transition ${
                      active
                        ? 'border-transparent bg-[var(--brand)] text-[var(--text-inverse)] shadow-[var(--shadow-md)]'
                        : 'border-[var(--border)] bg-[var(--surface-raised)] text-[var(--text-secondary)]'
                    }`}
                  >
                    <Icon size={16} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[14px] font-medium text-[var(--text-primary)]">{command.label}</span>
                    <span className="block truncate text-[12px] text-[var(--text-muted)]">{command.hint}</span>
                  </span>
                  {active && <CornerDownLeft size={15} className="text-[var(--brand)]" />}
                </div>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-4 border-t border-[var(--border)] px-4 py-2.5 text-[11px] text-[var(--text-muted)]">
          <span><kbd className="pd-kbd">↑</kbd> <kbd className="pd-kbd">↓</kbd> navigate</span>
          <span><kbd className="pd-kbd">↵</kbd> open</span>
          <span className="ml-auto hidden sm:inline"><kbd className="pd-kbd">G</kbd> then a letter to jump</span>
        </div>
      </div>
    </div>
  )
}
