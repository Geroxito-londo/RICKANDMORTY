import { Link } from '@tanstack/react-router'
import { ThemeToggle } from '../atoms/ThemeToggle'

const navItems = [
  { label: 'Inicio', to: '/' },
  { label: 'Characters', to: '/characters' },
  { label: 'Locations', to: '/locations' },
  { label: 'Episodes', to: '/episodes' },
] as const

export function AppHeader() {
  return (
    <header className="rounded-[32px] border border-app-border bg-app-surface px-5 py-5 shadow-app-card">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-app-accent">
            Rick & Morty Explorer
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-app-text">
            Multiverso simple, ordenado y funcional.
          </h1>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <nav aria-label="Principal" className="flex flex-wrap gap-2">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="focus-ring rounded-full border border-app-border px-4 py-2 text-sm font-semibold text-app-text"
                activeProps={{
                  className:
                    'focus-ring rounded-full border border-app-accent bg-app-accent-soft px-4 py-2 text-sm font-semibold text-app-text',
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
