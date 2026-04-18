import { keepPreviousData, useQuery } from '@tanstack/react-query'
import type { CharacterFilters } from '../search'
import { getCharacters } from '../services/character.service'

export function useCharactersQuery(filters: CharacterFilters) {
  return useQuery({
    queryKey: ['characters', filters],
    queryFn: ({ signal }) => getCharacters(filters, signal),
    placeholderData: keepPreviousData,
  })
}
