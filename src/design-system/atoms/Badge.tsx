import type { PropsWithChildren } from 'react'

type BadgeTone = 'accent' | 'success' | 'danger' | 'muted'

type BadgeProps = PropsWithChildren<{
  tone?: BadgeTone
}>

const tones = {
  accent: 'bg-app-accent-soft text-app-text',
  success: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-400/20 dark:text-emerald-100',
  danger: 'bg-rose-100 text-rose-900 dark:bg-rose-400/20 dark:text-rose-100',
  muted: 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-100',
}

export function Badge({ children, tone = 'accent' }: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]',
        tones[tone],
      ].join(' ')}
    >
      {children}
    </span>
  )
}
