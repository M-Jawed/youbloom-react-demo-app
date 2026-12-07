import { Suspense } from "react";
import UserDetails from "./user-details";
import UserDetailsSkeleton from "./user-details-skeleton";

const UserDetailPage = ({
  params,
}: {
  params: Promise<{ username: string }>;
}) => {
  return (
    <Suspense fallback={<UserDetailsSkeleton />}>
      <UserDetails params={params} />
    </Suspense>
  );
};

export default UserDetailPage;
