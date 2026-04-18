import type { PropsWithChildren } from 'react'

type FilterFieldProps = PropsWithChildren<{
  label: string
}>

export function FilterField({ children, label }: FilterFieldProps) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-semibold text-app-text">{label}</span>
      {children}
    </label>
  )
}
