import { useParams } from '@tanstack/react-router'
import { Badge } from '../../../design-system/atoms/Badge'
import { EmptyState } from '../../../design-system/molecules/EmptyState'
import { ErrorState } from '../../../design-system/molecules/ErrorState'
import { DetailSkeleton } from '../../../design-system/organisms/DetailSkeleton'
import { ResourceGrid } from '../../../design-system/organisms/ResourceGrid'
import { RelatedSection } from '../../../design-system/organisms/RelatedSection'
import { DetailTemplate } from '../../../design-system/templates/DetailTemplate'
import { EpisodeCard } from '../../episodes/components/EpisodeCard'
import { useCharacterEpisodesQuery } from '../hooks/useCharacterEpisodesQuery'
import { useCharacterLocationsQuery } from '../hooks/useCharacterLocationsQuery'
import { useCharacterQuery } from '../hooks/useCharacterQuery'
import { LocationCard } from '../../locations/components/LocationCard'

export function CharacterDetailPage() {
  const { characterId } = useParams({ from: '/characters/$characterId' })
  const characterQuery = useCharacterQuery(Number(characterId))
  const character = characterQuery.data
  const locationsQuery = useCharacterLocationsQuery(
    character ? [character.origin.url, character.location.url] : [],
  )
  const episodesQuery = useCharacterEpisodesQuery(character?.episode ?? [])

  if (characterQuery.isPending) return <DetailSkeleton />
  if (characterQuery.isError) {
    return (
      <ErrorState
        message={characterQuery.error.message}
        onRetry={() => void characterQuery.refetch()}
      />
    )
  }
  if (!character) return null

  return (
    <DetailTemplate
      backLabel="Volver a characters"
      backTo="/characters"
      title={character.name}
      description={`${character.name} es un ${character.species.toLowerCase()} con estado ${character.status.toLowerCase()} y ${character.episode.length} apariciones registradas.`}
      summary={<Badge>{character.gender}</Badge>}
      facts={[
        { label: 'Status', value: character.status },
        { label: 'Species', value: character.species || 'Sin dato' },
        { label: 'Type', value: character.type || 'Sin tipo' },
        { label: 'Origin', value: character.origin.name },
      ]}
      visual={
        <img
          src={character.image}
          alt={character.name}
          className="h-full min-h-72 w-full rounded-[22px] object-cover"
        />
      }
    >
      <RelatedSection
        title="Ubicaciones conectadas"
        description="Este bloque usa el endpoint multiple de locations."
      >
        {locationsQuery.isPending ? (
          <DetailSkeleton />
        ) : locationsQuery.data && locationsQuery.data.length > 0 ? (
          <ResourceGrid
            items={locationsQuery.data}
            getKey={(location) => location.id}
            renderItem={(location) => <LocationCard location={location} />}
          />
        ) : (
          <EmptyState
            title="Sin ubicaciones enlazadas"
            description="El personaje no tiene URLs validas de origen o destino."
          />
        )}
      </RelatedSection>

      <RelatedSection
        title="Episodios donde aparece"
        description="Este bloque usa el endpoint multiple de episodes."
      >
        {episodesQuery.isPending ? (
          <DetailSkeleton />
        ) : episodesQuery.data && episodesQuery.data.length > 0 ? (
          <ResourceGrid
            items={episodesQuery.data}
            getKey={(episode) => episode.id}
            renderItem={(episode) => <EpisodeCard episode={episode} />}
          />
        ) : (
          <EmptyState
            title="Sin episodios"
            description="No hay episodios relacionados para mostrar."
          />
        )}
      </RelatedSection>
    </DetailTemplate>
  )
}
