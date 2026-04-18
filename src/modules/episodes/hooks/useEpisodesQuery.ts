import { keepPreviousData, useQuery } from '@tanstack/react-query'
import type { EpisodeFilters } from '../search'
import { getEpisodes } from '../services/episode.service'

export function useEpisodesQuery(filters: EpisodeFilters) {
  return useQuery({
    queryKey: ['episodes', filters],
    queryFn: ({ signal }) => getEpisodes(filters, signal),
    placeholderData: keepPreviousData,
  })
}
