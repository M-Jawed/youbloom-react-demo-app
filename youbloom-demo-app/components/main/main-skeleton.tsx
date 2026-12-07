import { Card, CardContent, CardFooter, CardHeader } from "../ui/card";
import { Skeleton } from "../ui/skeleton";

export const UserCardSkeleton = () => {
  return (
    <Card>
      <CardHeader>
        <Skeleton className="aspect-4/3 w-full rounded-md" />
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-6 w-40" />
        <div className="space-y-1.5 pt-0.5">
          <Skeleton className="h-3.5 w-full" />
          <Skeleton className="h-3.5 w-4/5" />
        </div>
      </CardHeader>
      <CardFooter>
        <div className="flex w-full items-center justify-between gap-2">
          <div className="min-w-0 space-y-2">
            <div className="flex items-center gap-1.5">
              <Skeleton className="size-3.5 shrink-0 rounded-full" />
              <Skeleton className="h-3.5 w-24" />
            </div>
            <div className="flex items-center gap-1.5">
              <Skeleton className="size-3.5 shrink-0 rounded-full" />
              <Skeleton className="h-3.5 w-32" />
            </div>
          </div>
          <Skeleton className="h-7 w-20 shrink-0 rounded-md" />
        </div>
      </CardFooter>
    </Card>
  );
};

const MainSkeleton = () => {
  return (
    <Card className="mx-auto w-full max-w-6xl md:w-[80%]">
      <CardHeader>
        <Skeleton className="mx-auto h-9 w-full max-w-md rounded-md" />
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <UserCardSkeleton key={index} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default MainSkeleton;
