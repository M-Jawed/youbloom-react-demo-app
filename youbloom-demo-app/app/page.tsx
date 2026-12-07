import Main from "@/components/main/main";
import MainSkeleton from "@/components/main/main-skeleton";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getUsers } from "@/lib/actions/actions";
import { AlertCircle } from "lucide-react";
import { Suspense } from "react";

const UsersFeed = async () => {
  const res = await getUsers();

  if (!res.success) {
    return (
      <Card className="mx-auto w-full max-w-xl">
        <CardHeader className="justify-items-center text-center">
          <AlertCircle className="mb-2 size-8 text-destructive" />
          <CardTitle className="text-lg">Unable to load users</CardTitle>
          <CardDescription>{res.message}</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return <Main users={res.users} />;
};

export default function Home() {
  return (
    <section className="px-4 pb-8 sm:px-6">
      <Suspense fallback={<MainSkeleton />}>
        <UsersFeed />
      </Suspense>
    </section>
  );
}
