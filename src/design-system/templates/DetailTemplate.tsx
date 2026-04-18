import type { PropsWithChildren, ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import { Card } from '../atoms/Card'
import { DetailFact } from '../molecules/DetailFact'

type DetailTemplateProps = PropsWithChildren<{
  backLabel: string
  backTo: string
  description: string
  facts: Array<{ label: string; value: string }>
  summary?: ReactNode
  title: string
  visual: ReactNode
}>

export function DetailTemplate({
  backLabel,
  backTo,
  children,
  description,
  facts,
  summary,
  title,
  visual,
}: DetailTemplateProps) {
  return (
    <section className="space-y-5">
      <Link
        to={backTo}
        className="focus-ring inline-flex rounded-full border border-app-border bg-app-surface px-4 py-2 text-sm font-semibold text-app-text"
      >
        {backLabel}
      </Link>

      <Card className="overflow-hidden">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start">
          <div>
            {summary ? <div className="mb-4 flex flex-wrap gap-2">{summary}</div> : null}
            <h1 className="font-display text-4xl font-bold text-app-text">{title}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-app-muted">
              {description}
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">{facts.map((fact) => (
              <DetailFact key={fact.label} label={fact.label} value={fact.value} />
            ))}</div>
          </div>
          <div className="rounded-[28px] border border-app-border bg-app-surface p-4">
            {visual}
          </div>
        </div>
      </Card>

      {children}
    </section>
  )
}
