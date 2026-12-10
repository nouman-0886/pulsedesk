import type { ReactNode } from 'react'

import { ThemeProvider } from './theme/ThemeProvider'

type ProvidersProps = {
  children: ReactNode
}

/** App-wide providers. Add data/query/auth providers here as the app grows. */
export function Providers({ children }: ProvidersProps) {
  return <ThemeProvider>{children}</ThemeProvider>
}
