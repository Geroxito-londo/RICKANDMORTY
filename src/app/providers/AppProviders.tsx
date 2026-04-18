import type { PropsWithChildren } from 'react'
import { NuqsAdapter } from 'nuqs/adapters/tanstack-router'
import { ThemeProvider } from '../../shared/theme/ThemeProvider'

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <ThemeProvider>
      <NuqsAdapter>{children}</NuqsAdapter>
    </ThemeProvider>
  )
}
