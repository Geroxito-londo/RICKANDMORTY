import { useQueryStates } from 'nuqs'
import { characterSearchParams, type CharacterFilters } from '../search'

type CharacterFilterKey = Exclude<keyof CharacterFilters, 'page'>

export function useCharacterFilters() {
  const [filters, setFilters] = useQueryStates(characterSearchParams, {
    clearOnDefault: true,
    history: 'replace',
  })

  const activeFilters = Object.entries(filters).filter(([key, value]) => {
    return key !== 'page' && value !== ''
  }).length

  function setFilter(key: CharacterFilterKey, value: CharacterFilters[typeof key]) {
    void setFilters({ [key]: value, page: 1 } as Partial<CharacterFilters>)
  }

  function setPage(page: number) {
    void setFilters({ page })
  }

  function resetFilters() {
    void setFilters(null)
  }

  return { activeFilters, filters, resetFilters, setFilter, setPage }
}
