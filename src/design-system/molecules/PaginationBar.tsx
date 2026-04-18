import { Button } from '../atoms/Button'

type PaginationBarProps = {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function PaginationBar({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationBarProps) {
  const canGoBack = currentPage > 1
  const canGoNext = currentPage < totalPages

  return (
    <div
      aria-live="polite"
      className="flex flex-col gap-3 rounded-[28px] border border-app-border bg-app-surface p-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <p className="text-sm text-app-muted">
        Pagina {Math.min(currentPage, Math.max(totalPages, 1))} de{' '}
        {Math.max(totalPages, 1)}
      </p>
      <div className="flex gap-3">
        <Button
          disabled={!canGoBack}
          type="button"
          variant="ghost"
          onClick={() => onPageChange(currentPage - 1)}
        >
          Anterior
        </Button>
        <Button
          disabled={!canGoNext}
          type="button"
          variant="soft"
          onClick={() => onPageChange(currentPage + 1)}
        >
          Siguiente
        </Button>
      </div>
    </div>
  )
}
