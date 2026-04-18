import { ApiError, createEmptyPageResult, request } from '../../../shared/lib/api'
import { buildSearchParams } from '../../../shared/lib/url'
import type { EpisodeFilters } from '../search'
import {
  episodeSchema,
  episodesManySchema,
  episodesResponseSchema,
  type Episode,
} from '../schemas/episode.schema'

export async function getEpisodes(
  filters: EpisodeFilters,
  signal?: AbortSignal,
) {
  try {
    return await request(
      `/episode${buildSearchParams(filters)}`,
      episodesResponseSchema,
      signal,
    )
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return createEmptyPageResult<Episode>()
    }
    throw error
  }
}

export function getEpisode(episodeId: number, signal?: AbortSignal) {
  return request(`/episode/${episodeId}`, episodeSchema, signal)
}

export function getEpisodesByIds(ids: number[], signal?: AbortSignal) {
  return request(`/episode/${ids.join(',')}`, episodesManySchema, signal)
}
