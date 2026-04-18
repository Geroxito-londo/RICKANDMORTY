import { useQuery } from '@tanstack/react-query'
import { getIdsFromUrls } from '../../../shared/lib/url'
import { getEpisodesByIds } from '../../episodes/services/episode.service'

export function useCharacterEpisodesQuery(urls: string[]) {
  const ids = getIdsFromUrls(urls)

  return useQuery({
    queryKey: ['character-episodes', ids],
    queryFn: ({ signal }) => getEpisodesByIds(ids, signal),
    enabled: ids.length > 0,
  })
}
