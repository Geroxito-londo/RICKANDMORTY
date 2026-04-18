import { Badge } from '../../../design-system/atoms/Badge'
import { EmptyState } from '../../../design-system/molecules/EmptyState'
import { ErrorState } from '../../../design-system/molecules/ErrorState'
import { PaginationBar } from '../../../design-system/molecules/PaginationBar'
import { ListSkeleton } from '../../../design-system/organisms/ListSkeleton'
import { ResourceGrid } from '../../../design-system/organisms/ResourceGrid'
import { DirectoryTemplate } from '../../../design-system/templates/DirectoryTemplate'
import { EpisodeCard } from '../components/EpisodeCard'
import { EpisodesFilters } from '../components/EpisodesFilters'
import { useEpisodeFilters } from '../hooks/useEpisodeFilters'
import { useEpisodesQuery } from '../hooks/useEpisodesQuery'

export function EpisodesPage() {
  const { activeFilters, filters, resetFilters, setFilter, setPage } =
    useEpisodeFilters()
  const episodesQuery = useEpisodesQuery(filters)

  const content = (() => {
    if (episodesQuery.isPending) return <ListSkeleton />
    if (episodesQuery.isError) {
      return (
        <ErrorState
          message={episodesQuery.error.message}
          onRetry={() => void episodesQuery.refetch()}
        />
      )
    }
    if (episodesQuery.data.results.length === 0) {
      return (
        <EmptyState
          title="No encontramos episodes"
          description="Prueba con otro nombre o revisa el codigo del capitulo."
        />
      )
    }
    return (
      <>
        <ResourceGrid
          items={episodesQuery.data.results}
          getKey={(episode) => episode.id}
          renderItem={(episode) => <EpisodeCard episode={episode} />}
        />
        <PaginationBar
          currentPage={filters.page}
          totalPages={episodesQuery.data.info.pages}
          onPageChange={setPage}
        />
      </>
    )
  })()

  return (
    <DirectoryTemplate
      title="Episodes"
      description="Busqueda por nombre y codigo con detalle individual y relaciones por endpoint multiple."
      filters={
        <EpisodesFilters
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
              {episodesQuery.data?.info.count ?? 0} resultados
            </p>
            <p className="mt-1 text-sm text-app-muted">
              Pagina actual: {filters.page}
            </p>
          </div>
          <Badge tone={episodesQuery.isFetching ? 'accent' : 'muted'}>
            {episodesQuery.isFetching ? 'Actualizando' : 'Busqueda en URL'}
          </Badge>
        </div>
      }
    >
      <div className="space-y-5">{content}</div>
    </DirectoryTemplate>
  )
}
