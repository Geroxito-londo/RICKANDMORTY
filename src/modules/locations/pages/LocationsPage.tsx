import { Badge } from '../../../design-system/atoms/Badge'
import { EmptyState } from '../../../design-system/molecules/EmptyState'
import { ErrorState } from '../../../design-system/molecules/ErrorState'
import { PaginationBar } from '../../../design-system/molecules/PaginationBar'
import { ListSkeleton } from '../../../design-system/organisms/ListSkeleton'
import { ResourceGrid } from '../../../design-system/organisms/ResourceGrid'
import { DirectoryTemplate } from '../../../design-system/templates/DirectoryTemplate'
import { LocationCard } from '../components/LocationCard'
import { LocationsFilters } from '../components/LocationsFilters'
import { useLocationFilters } from '../hooks/useLocationFilters'
import { useLocationsQuery } from '../hooks/useLocationsQuery'

export function LocationsPage() {
  const { activeFilters, filters, resetFilters, setFilter, setPage } =
    useLocationFilters()
  const locationsQuery = useLocationsQuery(filters)

  const content = (() => {
    if (locationsQuery.isPending) return <ListSkeleton />
    if (locationsQuery.isError) {
      return (
        <ErrorState
          message={locationsQuery.error.message}
          onRetry={() => void locationsQuery.refetch()}
        />
      )
    }
    if (locationsQuery.data.results.length === 0) {
      return (
        <EmptyState
          title="No encontramos locations"
          description="Intenta con otra dimension o un nombre mas corto."
        />
      )
    }
    return (
      <>
        <ResourceGrid
          items={locationsQuery.data.results}
          getKey={(location) => location.id}
          renderItem={(location) => <LocationCard location={location} />}
        />
        <PaginationBar
          currentPage={filters.page}
          totalPages={locationsQuery.data.info.pages}
          onPageChange={setPage}
        />
      </>
    )
  })()

  return (
    <DirectoryTemplate
      title="Locations"
      description="Listado paginado, detalle individual y consultas multiples para residentes conectados."
      filters={
        <LocationsFilters
          activeFilters={activeFilters}
          filters={filters}
          onChange={setFilter}
          onReset={resetFilters}
        />
      }
      summary={
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-app-text">
              {locationsQuery.data?.info.count ?? 0} resultados
            </p>
            <p className="mt-1 text-sm text-app-muted">
              Pagina actual: {filters.page}
            </p>
          </div>
          <Badge tone={locationsQuery.isFetching ? 'accent' : 'muted'}>
            {locationsQuery.isFetching ? 'Actualizando' : 'Filtros compartibles'}
          </Badge>
        </div>
      }
    >
      <div className="space-y-5">{content}</div>
    </DirectoryTemplate>
  )
}
