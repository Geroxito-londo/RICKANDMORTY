import type { PropsWithChildren } from 'react'
import { Button } from '../atoms/Button'
import { Card } from '../atoms/Card'

type FiltersSectionProps = PropsWithChildren<{
  title: string
  description: string
  activeFilters: number
  onReset: () => void
}>

export function FiltersSection({
  activeFilters,
  children,
  description,
  onReset,
  title,
}: FiltersSectionProps) {
  return (
    <Card className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-app-text">{title}</h2>
          <p className="mt-1 text-sm text-app-muted">{description}</p>
        </div>
        <Button type="button" variant="ghost" onClick={onReset}>
          Limpiar ({activeFilters})
        </Button>
      </div>
      <div className="space-y-4">{children}</div>
    </Card>
  )
}
