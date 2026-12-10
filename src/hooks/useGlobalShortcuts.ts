import { useEffect } from 'react'
import { useNavigate } from 'react-router'

import { allNavItems } from '../app/navigation'

function isTyping(target: EventTarget | null) {
  const element = target as HTMLElement | null
  return Boolean(
    element &&
      (element.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(element.tagName)),
  )
}

/**
 * Global keyboard shortcuts:
 * - Ctrl/⌘ + K or "/" opens the command palette
 * - "G" then a letter jumps to a page (G I = Inbox, G T = Tickets…)
 */
export function useGlobalShortcuts(openPalette: () => void) {
  const navigate = useNavigate()

  useEffect(() => {
    let awaitingJump = false
    let jumpTimer = 0

    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        openPalette()
        return
      }

      if (event.metaKey || event.ctrlKey || event.altKey || isTyping(event.target)) return

      if (event.key === '/') {
        event.preventDefault()
        openPalette()
        return
      }

      const key = event.key.toUpperCase()

      if (awaitingJump) {
        awaitingJump = false
        window.clearTimeout(jumpTimer)
        const destination = allNavItems.find((item) => item.shortcut === key)
        if (destination) navigate(destination.path)
        return
      }

      if (key === 'G') {
        awaitingJump = true
        jumpTimer = window.setTimeout(() => (awaitingJump = false), 900)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.clearTimeout(jumpTimer)
    }
  }, [navigate, openPalette])
}
