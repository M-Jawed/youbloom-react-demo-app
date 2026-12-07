"use client";

import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import Image from "next/image";
import type { User } from "@/types";
import { Button } from "../ui/button";
import { Plus, UserCheck, Phone, Mail } from "lucide-react";
import { useState } from "react";
import { formatPhoneNumber } from "@/lib/utils";
import Link from "next/link";

const UserCard = ({ user }: { user: User }) => {
  const [followed, setFollowed] = useState<boolean>(false);

  return (
    <Card className="transition-transform duration-300 hover:scale-103">
      <Link href={`/user/${user.username}`}>
        <CardHeader>
          <div className="relative aspect-4/3 w-full overflow-hidden rounded-md bg-muted">
            <Image
              src="/images/avatar_photo.avif"
              alt={`${user.name} profile photo`}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover object-[50%_14%]"
            />
          </div>
          <span className="text-muted-foreground"> @{user.username} </span>
          <CardTitle className="text-xl">{user.name}</CardTitle>
          <CardDescription className="line-clamp-2">
            {user.company.name} — {user.company.catchPhrase}.
          </CardDescription>
        </CardHeader>
      </Link>
      <CardFooter>
        <div className="flex items-center justify-between gap-2 w-full">
          <div className="min-w-0 space-y-2">
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground whitespace-nowrap">
              <Phone className="size-3.5 shrink-0" />
              <span className="truncate">{formatPhoneNumber(user.phone)}</span>
            </span>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground whitespace-nowrap">
              <Mail className="size-3.5 shrink-0" />
              <span className="truncate">{user.email}</span>
            </span>
          </div>
          <Button
            type="button"
            onClick={() => setFollowed((prev) => !prev)}
            variant={followed ? "outline" : "default"}
          >
            {followed ? "Followed" : "Follow"}{" "}
            {followed ? <UserCheck /> : <Plus />}
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default UserCard;
