import { ApiError, createEmptyPageResult, request } from '../../../shared/lib/api'
import { buildSearchParams } from '../../../shared/lib/url'
import type { LocationFilters } from '../search'
import {
  locationSchema,
  locationsManySchema,
  locationsResponseSchema,
  type Location,
} from '../schemas/location.schema'

export async function getLocations(
  filters: LocationFilters,
  signal?: AbortSignal,
) {
  try {
    return await request(
      `/location${buildSearchParams(filters)}`,
      locationsResponseSchema,
      signal,
    )
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return createEmptyPageResult<Location>()
    }
    throw error
  }
}

export function getLocation(locationId: number, signal?: AbortSignal) {
  return request(`/location/${locationId}`, locationSchema, signal)
}

export function getLocationsByIds(ids: number[], signal?: AbortSignal) {
  return request(`/location/${ids.join(',')}`, locationsManySchema, signal)
}
