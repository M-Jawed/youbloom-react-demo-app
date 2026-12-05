"use client";

import Link from "next/link";
import { Button } from "../ui/button";
import { Home, ArrowUpRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "cn";
import ThemeButton from "../theme-button";

const NavItems = () => {
  const path = usePathname();
  return (
    <nav className="mx-auto flex justify-between items-center rounded-full border h-12 max-w-3xl border-black/10 bg-secondary/70 px-3 shadow-sm backdrop-blur-md">
      <div className="">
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
      <div className="px-3">
        <ThemeButton />
        <Button asChild className="bg-primary ml-3  ">
          <Link href={"/sign-in"}>
            {" "}
            Sign In <ArrowUpRight />{" "}
          </Link>
        </Button>
      </div>
    </nav>
  );
};

export default NavItems;
