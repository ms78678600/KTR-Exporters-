import { Card } from "../../../../components/ui/card"
import { Skeleton } from "../../../../components/ui/skeleton"

export function OrderDetailsSkeleton() {
  return (
    <div className="space-y-6 p-6 max-w-4xl mx-auto">
      {/* Customer Info */}
      <Card className="p-6 space-y-5">
        <Skeleton className="h-6 w-48" /> {/* section title */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
      </Card>

      {/* Order Info */}
      <Card className="p-6 space-y-5">
        <Skeleton className="h-6 w-48" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
      </Card>

      <Card className="p-6">
        <Skeleton className="h-10 w-1/2" />
      </Card>

      <Card className="p-6 space-y-5">
        <Skeleton className="h-6 w-48" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Skeleton className="h-10 w-full" />
          <div className="flex items-center gap-5">
            <Skeleton className="w-10 h-10 rounded-full" />
            <Skeleton className="w-20 h-20 rounded" />
          </div>
        </div>
      </Card>

      <Card className="p-6 space-y-4">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="w-28 h-28 rounded" />
      </Card>

      <Card className="p-6 flex items-center gap-3">
        <Skeleton className="h-5 w-5 rounded" />
        <Skeleton className="h-4 w-48" />
      </Card>

      <Card className="p-6 space-y-3">
        <Skeleton className="h-10 w-1/2" />
        <div className="flex items-center gap-3">
          <Skeleton className="h-5 w-5 rounded" />
          <Skeleton className="h-4 w-40" />
        </div>
      </Card>

      <Card className="p-6">
        <Skeleton className="h-40 w-full" />
      </Card>

      <Card className="p-6 space-y-2">
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-4 w-2/3" />
      </Card>

      <Card className="p-6">
        <Skeleton className="h-40 w-full" />
      </Card>

      <Card className="p-6">
        <Skeleton className="h-8 w-1/3" />
      </Card>
      <Card className="p-6 flex gap-4">
        <Skeleton className="h-10 w-[200px]" />
        <Skeleton className="h-10 w-28" />
      </Card>
    </div>
  )
}
