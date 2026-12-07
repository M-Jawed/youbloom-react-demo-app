import NavItems from "./nav-items";
import { Suspense } from "react";
import { Skeleton } from "../ui/skeleton";

const NavSkeleton = () => {
  return (
    <Skeleton className="mx-auto h-12 max-w-3xl rounded-full border border-border" />
  );
};

const Header = () => {
  return (
    <header className="sticky top-4 z-50 mb-6 w-full px-4 sm:mb-10">
      <Suspense fallback={<NavSkeleton />}>
        <NavItems />
      </Suspense>
    </header>
  );
};

export default Header;
