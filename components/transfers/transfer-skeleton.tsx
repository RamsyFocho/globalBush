import { Skeleton } from '@/components/ui/skeleton'

export function TransferSkeleton() {
  return (
    <div className="space-y-4">
      {[...Array(3)].map((_, i) => (
        <div key={i} className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-6">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="md:w-1/4">
                <Skeleton className="w-full h-full aspect-video rounded-lg" />
              </div>
              <div className="md:w-2/4 flex-1">
                <Skeleton className="h-6 w-3/4 mb-2" />
                <Skeleton className="h-4 w-full mb-4" />
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-4 w-4/6" />
                  <Skeleton className="h-4 w-3/6" />
                  <Skeleton className="h-4 w-4/6" />
                </div>
                <Skeleton className="h-4 w-1/2" />
              </div>
              <div className="md:w-1/4 flex flex-col justify-between items-end">
                <div className="text-right">
                  <Skeleton className="h-8 w-24 mb-2" />
                  <Skeleton className="h-4 w-16" />
                </div>
                <Skeleton className="h-12 w-full rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
