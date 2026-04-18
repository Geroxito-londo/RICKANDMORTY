import { useQueryStates } from 'nuqs'
import { episodeSearchParams, type EpisodeFilters } from '../search'

type EpisodeFilterKey = Exclude<keyof EpisodeFilters, 'page'>

export function useEpisodeFilters() {
  const [filters, setFilters] = useQueryStates(episodeSearchParams, {
    clearOnDefault: true,
    history: 'replace',
  })

  const activeFilters = Object.entries(filters).filter(([key, value]) => {
    return key !== 'page' && value !== ''
  }).length

  function setFilter(key: EpisodeFilterKey, value: string) {
    void setFilters({ [key]: value, page: 1 } as Partial<EpisodeFilters>)
  }

  function setPage(page: number) {
    void setFilters({ page })
  }

  function resetFilters() {
    void setFilters(null)
  }

  return { activeFilters, filters, resetFilters, setFilter, setPage }
}
