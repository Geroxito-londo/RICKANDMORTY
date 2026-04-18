type EmptyStateProps = {
  title: string
  description: string
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="rounded-[28px] border border-dashed border-app-border bg-app-surface p-8 text-center">
      <p className="font-display text-2xl font-bold text-app-text">{title}</p>
      <p className="mt-2 text-sm text-app-muted">{description}</p>
    </div>
  )
}
