import type { InputHTMLAttributes } from 'react'

export function Input({
  className = '',
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={[
        'focus-ring w-full rounded-2xl border border-app-border bg-app-surface',
        'px-4 py-3 text-sm text-app-text placeholder:text-app-muted/80',
        className,
      ].join(' ')}
      {...props}
    />
  )
}
