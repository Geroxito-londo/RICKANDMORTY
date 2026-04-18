import { useQuery } from '@tanstack/react-query'
import { getIdsFromUrls } from '../../../shared/lib/url'
import { getCharactersByIds } from '../../characters/services/character.service'

export function useEpisodeCharactersQuery(urls: string[]) {
  const ids = getIdsFromUrls(urls)

  return useQuery({
    queryKey: ['episode-characters', ids],
    queryFn: ({ signal }) => getCharactersByIds(ids, signal),
    enabled: ids.length > 0,
  })
}
