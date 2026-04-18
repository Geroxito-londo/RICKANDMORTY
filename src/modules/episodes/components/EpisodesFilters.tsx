import { Input } from '../../../design-system/atoms/Input'
import { FilterField } from '../../../design-system/molecules/FilterField'
import { FiltersSection } from '../../../design-system/organisms/FiltersSection'
import type { EpisodeFilters } from '../search'

type EpisodesFiltersProps = {
  activeFilters: number
  filters: EpisodeFilters
  onChange: (field: keyof Omit<EpisodeFilters, 'page'>, value: string) => void
  onReset: () => void
}

export function EpisodesFilters({
  activeFilters,
  filters,
  onChange,
  onReset,
}: EpisodesFiltersProps) {
  return (
    <FiltersSection
      title="Filtros"
      description="Todos los filtros del endpoint /episode."
      activeFilters={activeFilters}
      onReset={onReset}
    >
      <FilterField label="Nombre">
        <Input value={filters.name} onChange={(e) => onChange('name', e.target.value)} />
      </FilterField>
      <FilterField label="Codigo">
        <Input
          value={filters.episode}
          placeholder="S01E01"
          onChange={(e) => onChange('episode', e.target.value)}
        />
      </FilterField>
    </FiltersSection>
  )
}
