import { useQuery } from '@tanstack/react-query'
import { getLocation } from '../services/location.service'

export function useLocationQuery(locationId: number) {
  return useQuery({
    queryKey: ['location', locationId],
    queryFn: ({ signal }) => getLocation(locationId, signal),
    enabled: Number.isFinite(locationId),
  })
}
