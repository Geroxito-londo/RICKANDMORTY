import { useQuery } from '@tanstack/react-query'
import { getEpisode } from '../services/episode.service'

export function useEpisodeQuery(episodeId: number) {
  return useQuery({
    queryKey: ['episode', episodeId],
    queryFn: ({ signal }) => getEpisode(episodeId, signal),
    enabled: Number.isFinite(episodeId),
  })
}
