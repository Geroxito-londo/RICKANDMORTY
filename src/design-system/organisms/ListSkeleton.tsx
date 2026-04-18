import { Card } from '../atoms/Card'
import { Skeleton } from '../atoms/Skeleton'

type ListSkeletonProps = {
  cards?: number
}

export function ListSkeleton({ cards = 6 }: ListSkeletonProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: cards }).map((_, index) => (
        <Card key={index} className="space-y-4">
          <Skeleton className="h-44 w-full rounded-[22px]" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-7 w-3/4" />
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-4 w-1/2" />
        </Card>
      ))}
    </div>
  )
}
