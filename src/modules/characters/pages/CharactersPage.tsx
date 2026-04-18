import { Badge } from '../../../design-system/atoms/Badge'
import { EmptyState } from '../../../design-system/molecules/EmptyState'
import { ErrorState } from '../../../design-system/molecules/ErrorState'
import { PaginationBar } from '../../../design-system/molecules/PaginationBar'
import { ListSkeleton } from '../../../design-system/organisms/ListSkeleton'
import { ResourceGrid } from '../../../design-system/organisms/ResourceGrid'
import { DirectoryTemplate } from '../../../design-system/templates/DirectoryTemplate'
import { CharacterCard } from '../components/CharacterCard'
import { CharactersFilters } from '../components/CharactersFilters'
import { useCharacterFilters } from '../hooks/useCharacterFilters'
import { useCharactersQuery } from '../hooks/useCharactersQuery'

export function CharactersPage() {
  const { activeFilters, filters, resetFilters, setFilter, setPage } =
    useCharacterFilters()
  const charactersQuery = useCharactersQuery(filters)

  const content = (() => {
    if (charactersQuery.isPending) return <ListSkeleton />
    if (charactersQuery.isError) {
      return (
        <ErrorState
          message={charactersQuery.error.message}
          onRetry={() => void charactersQuery.refetch()}
        />
      )
    }
    if (charactersQuery.data.results.length === 0) {
      return (
        <EmptyState
          title="No encontramos personajes"
          description="Prueba otro nombre o combina filtros mas abiertos."
        />
      )
    }
    return (
      <>
        <ResourceGrid
          items={charactersQuery.data.results}
          getKey={(character) => character.id}
          renderItem={(character) => <CharacterCard character={character} />}
        />
        <PaginationBar
          currentPage={filters.page}
          totalPages={charactersQuery.data.info.pages}
          onPageChange={setPage}
        />
      </>
    )
  })()

  return (
    <DirectoryTemplate
      title="Characters"
      description="Listado completo, detalle por personaje y uso del endpoint multiple para relaciones."
      filters={
        <CharactersFilters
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
              {charactersQuery.data?.info.count ?? 0} resultados
            </p>
            <p className="mt-1 text-sm text-app-muted">
              Pagina actual: {filters.page}
            </p>
          </div>
          <Badge tone={charactersQuery.isFetching ? 'accent' : 'muted'}>
            {charactersQuery.isFetching ? 'Actualizando' : 'URL sincronizada'}
          </Badge>
        </div>
      }
    >
      <div className="space-y-5">{content}</div>
    </DirectoryTemplate>
  )
}
