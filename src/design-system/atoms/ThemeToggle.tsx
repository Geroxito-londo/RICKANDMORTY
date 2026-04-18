import { useTheme } from '../../shared/theme/useTheme'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Cambiar tema"
      className="focus-ring rounded-full border border-app-border bg-app-surface px-4 py-2 text-sm font-semibold text-app-text"
    >
      {theme === 'light' ? 'Dark mode' : 'Light mode'}
    </button>
  )
}
