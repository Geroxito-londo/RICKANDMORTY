import { Card } from '../atoms/Card'
import { Skeleton } from '../atoms/Skeleton'
import { ListSkeleton } from './ListSkeleton'

export function DetailSkeleton() {
  return (
    <div className="space-y-5">
      <Card className="space-y-4">
        <Skeleton className="h-6 w-28" />
        <Skeleton className="h-12 w-2/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <div className="grid gap-3 sm:grid-cols-2">
          <Skeleton className="h-20" />
          <Skeleton className="h-20" />
          <Skeleton className="h-20" />
          <Skeleton className="h-20" />
        </div>
      </Card>
      <ListSkeleton cards={3} />
    </div>
  )
}
