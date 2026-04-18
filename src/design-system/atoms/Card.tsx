import type { PropsWithChildren } from 'react'

type CardProps = PropsWithChildren<{
  className?: string
}>

export function Card({ children, className = '' }: CardProps) {
  return (
    <article
      className={[
        'glass-border rounded-[28px] border border-app-border bg-app-card',
        'p-5 shadow-app-card',
        className,
      ].join(' ')}
    >
      {children}
    </article>
  )
}
