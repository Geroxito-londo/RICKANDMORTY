import { Input } from '../../../design-system/atoms/Input'
import { FilterField } from '../../../design-system/molecules/FilterField'
import { FiltersSection } from '../../../design-system/organisms/FiltersSection'
import type { LocationFilters } from '../search'

type LocationsFiltersProps = {
  activeFilters: number
  filters: LocationFilters
  onChange: (field: keyof Omit<LocationFilters, 'page'>, value: string) => void
  onReset: () => void
}

export function LocationsFilters({
  activeFilters,
  filters,
  onChange,
  onReset,
}: LocationsFiltersProps) {
  return (
    <FiltersSection
      title="Filtros"
      description="Todos los filtros del endpoint /location."
      activeFilters={activeFilters}
      onReset={onReset}
    >
      <FilterField label="Nombre">
        <Input value={filters.name} onChange={(e) => onChange('name', e.target.value)} />
      </FilterField>
      <FilterField label="Type">
        <Input value={filters.type} onChange={(e) => onChange('type', e.target.value)} />
      </FilterField>
      <FilterField label="Dimension">
        <Input
          value={filters.dimension}
          onChange={(e) => onChange('dimension', e.target.value)}
        />
      </FilterField>
    </FiltersSection>
  )
}
