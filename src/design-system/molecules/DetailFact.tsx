type DetailFactProps = {
  label: string
  value: string
}

export function DetailFact({ label, value }: DetailFactProps) {
  return (
    <div className="rounded-3xl border border-app-border bg-app-surface px-4 py-3">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-app-muted">
        {label}
      </p>
      <p className="mt-2 text-sm font-medium text-app-text">{value}</p>
    </div>
  )
}
