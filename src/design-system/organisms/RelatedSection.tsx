import type { PropsWithChildren } from 'react'
import { Card } from '../atoms/Card'

type RelatedSectionProps = PropsWithChildren<{
  title: string
  description: string
}>

export function RelatedSection({
  children,
  description,
  title,
}: RelatedSectionProps) {
  return (
    <Card className="space-y-4">
      <div>
        <h2 className="font-display text-2xl font-bold text-app-text">{title}</h2>
        <p className="mt-1 text-sm text-app-muted">{description}</p>
      </div>
      {children}
    </Card>
  )
}
