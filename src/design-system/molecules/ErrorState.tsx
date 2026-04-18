import { Button } from '../atoms/Button'

type ErrorStateProps = {
  message: string
  onRetry: () => void
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="rounded-[28px] border border-app-border bg-app-surface p-8">
      <p className="font-display text-2xl font-bold text-app-text">
        Algo salio mal
      </p>
      <p className="mt-2 text-sm text-app-muted">{message}</p>
      <Button className="mt-5" onClick={onRetry} type="button">
        Reintentar
      </Button>
    </div>
  )
}
