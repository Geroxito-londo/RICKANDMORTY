import { useParams } from '@tanstack/react-router'
import { Badge } from '../../../design-system/atoms/Badge'
import { EmptyState } from '../../../design-system/molecules/EmptyState'
import { ErrorState } from '../../../design-system/molecules/ErrorState'
import { DetailSkeleton } from '../../../design-system/organisms/DetailSkeleton'
import { ResourceGrid } from '../../../design-system/organisms/ResourceGrid'
import { RelatedSection } from '../../../design-system/organisms/RelatedSection'
import { DetailTemplate } from '../../../design-system/templates/DetailTemplate'
import { CharacterCard } from '../../characters/components/CharacterCard'
import { useEpisodeCharactersQuery } from '../hooks/useEpisodeCharactersQuery'
import { useEpisodeQuery } from '../hooks/useEpisodeQuery'

export function EpisodeDetailPage() {
  const { episodeId } = useParams({ from: '/episodes/$episodeId' })
  const episodeQuery = useEpisodeQuery(Number(episodeId))
  const episode = episodeQuery.data
  const charactersQuery = useEpisodeCharactersQuery(episode?.characters ?? [])

  if (episodeQuery.isPending) return <DetailSkeleton />
  if (episodeQuery.isError) {
    return (
      <ErrorState
        message={episodeQuery.error.message}
        onRetry={() => void episodeQuery.refetch()}
      />
    )
  }
  if (!episode) return null

  return (
    <DetailTemplate
      backLabel="Volver a episodes"
      backTo="/episodes"
      title={episode.name}
      description={`${episode.name} se estreno el ${episode.air_date} y enlaza ${episode.characters.length} personajes en la API.`}
      summary={<Badge>{episode.episode}</Badge>}
      facts={[
        { label: 'Codigo', value: episode.episode },
        { label: 'Air date', value: episode.air_date },
        { label: 'Characters', value: String(episode.characters.length) },
        { label: 'Created', value: episode.created.slice(0, 10) },
      ]}
      visual={
        <div className="flex min-h-72 items-center justify-center rounded-[24px] bg-app-accent-soft">
          <p className="font-display text-6xl font-bold text-app-text">
            {episode.episode}
          </p>
        </div>
      }
    >
      <RelatedSection
        title="Characters"
        description="Este bloque usa el endpoint multiple de characters."
      >
        {charactersQuery.isPending ? (
          <DetailSkeleton />
        ) : charactersQuery.data && charactersQuery.data.length > 0 ? (
          <ResourceGrid
            items={charactersQuery.data}
            getKey={(character) => character.id}
            renderItem={(character) => <CharacterCard character={character} />}
          />
        ) : (
          <EmptyState
            title="Sin personajes"
            description="No hay personajes enlazados para este episodio."
          />
        )}
      </RelatedSection>
    </DetailTemplate>
  )
}
