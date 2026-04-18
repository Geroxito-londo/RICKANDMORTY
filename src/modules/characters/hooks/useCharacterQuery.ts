import { useQuery } from '@tanstack/react-query'
import { getCharacter } from '../services/character.service'

export function useCharacterQuery(characterId: number) {
  return useQuery({
    queryKey: ['character', characterId],
    queryFn: ({ signal }) => getCharacter(characterId, signal),
    enabled: Number.isFinite(characterId),
  })
}
