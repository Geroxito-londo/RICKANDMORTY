import type { SelectHTMLAttributes } from 'react'

export function Select({
  className = '',
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={[
        'focus-ring w-full rounded-2xl border border-app-border bg-app-surface',
        'px-4 py-3 text-sm text-app-text',
        className,
      ].join(' ')}
      {...props}
    />
  )
}
