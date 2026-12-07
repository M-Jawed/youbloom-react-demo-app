"use client";

import Link from "next/link";
import { Button } from "../ui/button";
import { ArrowUpRight, LogOut } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "cn";
import ThemeButton from "../theme-button";
import { useAuth } from "@/context/auth-context";

const NavItems = () => {
  const path = usePathname();
  const { isAuthenticated, isHydrated, logout } = useAuth();

  return (
    <nav className="mx-auto flex h-12 max-w-3xl items-center justify-between rounded-full border border-border bg-secondary/70 px-2 shadow-sm backdrop-blur-md sm:px-3">
      <div className="flex items-center gap-1">
        <Button variant={"ghost"} asChild>
          <Link
            href={"/"}
            className={cn(
              path === "/" &&
                "font-bold underline text-primary underline-offset-1",
            )}
          >
            Home
          </Link>
        </Button>
        <Button variant={"ghost"} asChild>
          <Link
            href={"/about"}
            className={cn(
              path === "/about" &&
                "font-bold underline text-primary underline-offset-1",
            )}
          >
            About
          </Link>
        </Button>
      </div>
      <div className="flex items-center gap-2 sm:px-2">
        <ThemeButton />
        {isHydrated && isAuthenticated ? (
          <Button
            type="button"
            variant="outline"
            onClick={logout}
          >
            Sign Out <LogOut />
          </Button>
        ) : (
          <Button asChild className="bg-primary">
            <Link href={"/sign-in"}>
              Sign In <ArrowUpRight />
            </Link>
          </Button>
        )}
      </div>
    </nav>
  );
};

export default NavItems;
