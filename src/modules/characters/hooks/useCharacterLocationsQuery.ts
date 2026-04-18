import { useQuery } from '@tanstack/react-query'
import { getIdsFromUrls } from '../../../shared/lib/url'
import { getLocationsByIds } from '../../locations/services/location.service'

export function useCharacterLocationsQuery(urls: string[]) {
  const ids = getIdsFromUrls(urls)

  return useQuery({
    queryKey: ['character-locations', ids],
    queryFn: ({ signal }) => getLocationsByIds(ids, signal),
    enabled: ids.length > 0,
  })
}
