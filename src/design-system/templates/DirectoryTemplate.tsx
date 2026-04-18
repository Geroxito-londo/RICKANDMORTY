import type { PropsWithChildren, ReactNode } from 'react'

type DirectoryTemplateProps = PropsWithChildren<{
  title: string
  description: string
  filters: ReactNode
  summary: ReactNode
}>

export function DirectoryTemplate({
  children,
  description,
  filters,
  summary,
  title,
}: DirectoryTemplateProps) {
  return (
    <section className="space-y-5">
      <div className="rounded-[32px] border border-app-border bg-app-surface p-6 shadow-app-card">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.3em] text-app-accent">
          Exploracion
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold text-app-text">
          {title}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-app-muted">{description}</p>
      </div>

      <div className="grid gap-5 xl:grid-cols-[320px_minmax(0,1fr)]">
        <aside className="space-y-5">{filters}</aside>
        <div className="space-y-5">
          <div className="rounded-[28px] border border-app-border bg-app-surface p-4 shadow-app-card">
            {summary}
          </div>
          {children}
        </div>
      </div>
    </section>
  )
}
