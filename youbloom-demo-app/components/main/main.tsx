"use client";

import UserCard from "./user-card";
import { User } from "@/types";
import { Card, CardContent, CardHeader } from "../ui/card";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../ui/input-group";
import { useState } from "react";
import { Search } from "lucide-react";

const Main = ({ users }: { users: User[] }) => {
  const [search, setSearch] = useState<string>("");

  const query = search.toLowerCase().trim();

  const filteredUsers = (users ?? []).filter(
    (user: User) =>
      user.name.toLowerCase().includes(query) ||
      user.username.toLowerCase().includes(query),
  );

  return (
    <Card className="mx-auto w-full max-w-6xl md:w-[80%]">
      <CardHeader>
        <InputGroup className="mx-auto h-9 w-full max-w-md">
          <InputGroupInput
            type="search"
            aria-label="Search users"
            placeholder="Search for user..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-full"
          />
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
        </InputGroup>
      </CardHeader>
      <CardContent>
        {filteredUsers.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No users found
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredUsers.map((user: User) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default Main;
