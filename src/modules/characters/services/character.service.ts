import { ApiError, createEmptyPageResult, request } from '../../../shared/lib/api'
import { buildSearchParams } from '../../../shared/lib/url'
import type { CharacterFilters } from '../search'
import {
  characterSchema,
  charactersManySchema,
  charactersResponseSchema,
  type Character,
} from '../schemas/character.schema'

export async function getCharacters(
  filters: CharacterFilters,
  signal?: AbortSignal,
) {
  try {
    return await request(
      `/character${buildSearchParams(filters)}`,
      charactersResponseSchema,
      signal,
    )
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return createEmptyPageResult<Character>()
    }
    throw error
  }
}

export function getCharacter(characterId: number, signal?: AbortSignal) {
  return request(`/character/${characterId}`, characterSchema, signal)
}

export function getCharactersByIds(ids: number[], signal?: AbortSignal) {
  return request(`/character/${ids.join(',')}`, charactersManySchema, signal)
}
