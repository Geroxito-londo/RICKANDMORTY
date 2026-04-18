import { Link } from '@tanstack/react-router'
import { Card } from '../../../design-system/atoms/Card'
import type { Location } from '../schemas/location.schema'

export function LocationCard({ location }: { location: Location }) {
  return (
    <Link
      to="/locations/$locationId"
      params={{ locationId: String(location.id) }}
      className="focus-ring block"
    >
      <Card className="h-full space-y-4">
        <div className="flex h-24 items-center justify-center rounded-[24px] bg-app-accent-soft">
          <p className="font-display text-4xl font-bold text-app-text">
            {location.name.slice(0, 1)}
          </p>
        </div>
        <div>
          <h3 className="font-display text-2xl font-bold text-app-text">
            {location.name}
          </h3>
          <p className="mt-1 text-sm text-app-muted">
            {location.type || 'Tipo desconocido'}
          </p>
        </div>
        <p className="text-sm leading-6 text-app-muted">
          Dimension: {location.dimension || 'Sin dato'}
        </p>
      </Card>
    </Link>
  )
}
