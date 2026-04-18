export const characterStatusValues = ['', 'alive', 'dead', 'unknown'] as const
export const characterGenderValues = [
  '',
  'female',
  'male',
  'genderless',
  'unknown',
] as const

export const characterStatusOptions = [
  { label: 'Todos', value: '' },
  { label: 'Alive', value: 'alive' },
  { label: 'Dead', value: 'dead' },
  { label: 'Unknown', value: 'unknown' },
] as const

export const characterGenderOptions = [
  { label: 'Todos', value: '' },
  { label: 'Female', value: 'female' },
  { label: 'Male', value: 'male' },
  { label: 'Genderless', value: 'genderless' },
  { label: 'Unknown', value: 'unknown' },
] as const
