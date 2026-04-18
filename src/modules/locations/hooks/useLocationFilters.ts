import { useQueryStates } from 'nuqs'
import { locationSearchParams, type LocationFilters } from '../search'

type LocationFilterKey = Exclude<keyof LocationFilters, 'page'>

export function useLocationFilters() {
  const [filters, setFilters] = useQueryStates(locationSearchParams, {
    clearOnDefault: true,
    history: 'replace',
  })

  const activeFilters = Object.entries(filters).filter(([key, value]) => {
    return key !== 'page' && value !== ''
  }).length

  function setFilter(key: LocationFilterKey, value: string) {
    void setFilters({ [key]: value, page: 1 } as Partial<LocationFilters>)
  }

  function setPage(page: number) {
    void setFilters({ page })
  }

  function resetFilters() {
    void setFilters(null)
  }

  return { activeFilters, filters, resetFilters, setFilter, setPage }
}
