import { useParams } from '@tanstack/react-router'
import { Badge } from '../../../design-system/atoms/Badge'
import { EmptyState } from '../../../design-system/molecules/EmptyState'
import { ErrorState } from '../../../design-system/molecules/ErrorState'
import { DetailSkeleton } from '../../../design-system/organisms/DetailSkeleton'
import { ResourceGrid } from '../../../design-system/organisms/ResourceGrid'
import { RelatedSection } from '../../../design-system/organisms/RelatedSection'
import { DetailTemplate } from '../../../design-system/templates/DetailTemplate'
import { CharacterCard } from '../../characters/components/CharacterCard'
import { useLocationQuery } from '../hooks/useLocationQuery'
import { useLocationResidentsQuery } from '../hooks/useLocationResidentsQuery'

export function LocationDetailPage() {
  const { locationId } = useParams({ from: '/locations/$locationId' })
  const locationQuery = useLocationQuery(Number(locationId))
  const location = locationQuery.data
  const residentsQuery = useLocationResidentsQuery(location?.residents ?? [])

  if (locationQuery.isPending) return <DetailSkeleton />
  if (locationQuery.isError) {
    return (
      <ErrorState
        message={locationQuery.error.message}
        onRetry={() => void locationQuery.refetch()}
      />
    )
  }
  if (!location) return null

  return (
    <DetailTemplate
      backLabel="Volver a locations"
      backTo="/locations"
      title={location.name}
      description={`${location.name} pertenece a ${location.dimension || 'una dimension sin nombre'} y tiene ${location.residents.length} residentes enlazados.`}
      summary={<Badge>{location.type || 'Sin tipo'}</Badge>}
      facts={[
        { label: 'Type', value: location.type || 'Sin tipo' },
        { label: 'Dimension', value: location.dimension || 'Sin dato' },
        { label: 'Residents', value: String(location.residents.length) },
        { label: 'Created', value: location.created.slice(0, 10) },
      ]}
      visual={
        <div className="flex min-h-72 items-center justify-center rounded-[24px] bg-app-accent-soft">
          <p className="font-display text-7xl font-bold text-app-text">
            {location.name.slice(0, 2).toUpperCase()}
          </p>
        </div>
      }
    >
      <RelatedSection
        title="Residents"
        description="Este bloque usa el endpoint multiple de characters."
      >
        {residentsQuery.isPending ? (
          <DetailSkeleton />
        ) : residentsQuery.data && residentsQuery.data.length > 0 ? (
          <ResourceGrid
            items={residentsQuery.data}
            getKey={(resident) => resident.id}
            renderItem={(resident) => <CharacterCard character={resident} />}
          />
        ) : (
          <EmptyState
            title="Sin residentes"
            description="Esta location no tiene personajes relacionados."
          />
        )}
      </RelatedSection>
    </DetailTemplate>
  )
}
