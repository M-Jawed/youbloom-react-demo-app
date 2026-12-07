import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const InfoRowSkeleton = () => (
  <div className="flex items-start gap-3">
    <Skeleton className="mt-0.5 size-4 shrink-0 rounded-sm" />
    <div className="flex-1 space-y-1.5">
      <Skeleton className="h-3 w-16" />
      <Skeleton className="h-4 w-44" />
    </div>
  </div>
);

const UserDetailsSkeleton = () => {
  return (
    <section className="mx-auto w-full max-w-5xl space-y-6 px-4 pb-8 pt-2 sm:px-6">
      <div className="flex items-center justify-between">
        <Skeleton className="h-7 w-32 rounded-md" />
        <Skeleton className="h-5 w-20 rounded-full" />
      </div>

      <Card className="overflow-hidden pt-0">
        <Skeleton className="h-28 w-full rounded-none sm:h-36" />
        <CardContent className="relative -mt-12 space-y-5 sm:-mt-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <Skeleton className="size-24 shrink-0 rounded-2xl border-4 border-card sm:size-28" />
              <div className="space-y-2 pb-1">
                <Skeleton className="h-7 w-48 sm:h-8 sm:w-56" />
                <div className="flex flex-wrap items-center gap-2">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-5 w-32 rounded-full" />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Skeleton className="h-8 w-24 rounded-md" />
              <Skeleton className="h-8 w-24 rounded-md" />
            </div>
          </div>
        </CardContent>
      </Card>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-3.5 w-48" />
          </CardHeader>
          <CardContent className="space-y-4">
            <InfoRowSkeleton />
            <InfoRowSkeleton />
            <InfoRowSkeleton />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-3.5 w-48" />
          </CardHeader>
          <CardContent className="space-y-4">
            <InfoRowSkeleton />
            <InfoRowSkeleton />
            <InfoRowSkeleton />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <Skeleton className="h-5 w-36" />
          <Skeleton className="h-3.5 w-52" />
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="space-y-2 rounded-lg border bg-muted/40 p-4"
              >
                <Skeleton className="h-3 w-20" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
};

export default UserDetailsSkeleton;
