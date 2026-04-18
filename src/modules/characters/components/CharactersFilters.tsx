import { Input } from '../../../design-system/atoms/Input'
import { Select } from '../../../design-system/atoms/Select'
import { FilterField } from '../../../design-system/molecules/FilterField'
import { FiltersSection } from '../../../design-system/organisms/FiltersSection'
import {
  characterGenderOptions,
  characterStatusOptions,
} from '../constants'
import type { CharacterFilters } from '../search'

type CharactersFiltersProps = {
  activeFilters: number
  filters: CharacterFilters
  onChange: (field: keyof Omit<CharacterFilters, 'page'>, value: string) => void
  onReset: () => void
}

export function CharactersFilters({
  activeFilters,
  filters,
  onChange,
  onReset,
}: CharactersFiltersProps) {
  return (
    <FiltersSection
      title="Filtros"
      description="Todos los filtros del endpoint /character en un solo lugar."
      activeFilters={activeFilters}
      onReset={onReset}
    >
      <FilterField label="Nombre">
        <Input value={filters.name} onChange={(e) => onChange('name', e.target.value)} />
      </FilterField>
      <FilterField label="Status">
        <Select value={filters.status} onChange={(e) => onChange('status', e.target.value)}>
          {characterStatusOptions.map((option) => (
            <option key={option.value || 'all-status'} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </FilterField>
      <FilterField label="Species">
        <Input value={filters.species} onChange={(e) => onChange('species', e.target.value)} />
      </FilterField>
      <FilterField label="Type">
        <Input value={filters.type} onChange={(e) => onChange('type', e.target.value)} />
      </FilterField>
      <FilterField label="Gender">
        <Select value={filters.gender} onChange={(e) => onChange('gender', e.target.value)}>
          {characterGenderOptions.map((option) => (
            <option key={option.value || 'all-gender'} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </FilterField>
    </FiltersSection>
  )
}
