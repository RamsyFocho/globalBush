import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function ActivityCardSkeleton() {
  return (
    <Card className="rounded-2xl shadow-lg">
      <CardHeader className="p-0">
        <Skeleton className="w-full h-48 rounded-t-2xl" />
      </CardHeader>
      <CardContent className="p-6 space-y-3">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <div className="flex justify-between items-center pt-4">
          <Skeleton className="h-8 w-1/4" />
          <Skeleton className="h-10 w-1/3" />
        </div>
      </CardContent>
    </Card>
  );
}
