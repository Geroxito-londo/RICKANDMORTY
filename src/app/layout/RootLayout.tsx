import { Outlet } from '@tanstack/react-router'
import { AppHeader } from '../../design-system/organisms/AppHeader'
import { AppProviders } from '../providers/AppProviders'
import { AppShell } from './AppShell'

export function RootLayout() {
  return (
    <AppProviders>
      <AppShell>
        <div className="surface-grid">
          <AppHeader />
          <Outlet />
        </div>
      </AppShell>
    </AppProviders>
  )
}
