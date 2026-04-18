import { keepPreviousData, useQuery } from '@tanstack/react-query'
import type { LocationFilters } from '../search'
import { getLocations } from '../services/location.service'

export function useLocationsQuery(filters: LocationFilters) {
  return useQuery({
    queryKey: ['locations', filters],
    queryFn: ({ signal }) => getLocations(filters, signal),
    placeholderData: keepPreviousData,
  })
}
