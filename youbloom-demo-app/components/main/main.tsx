import { getPosts } from "@/lib/actions/actions";
import UserCard from "./user-card";
import { User } from "@/types";
import { Card, CardContent } from "../ui/card";

const Main = async () => {
  const posts = (await getPosts()).posts;
  return (
    <Card>
      <CardContent>
        <div className="grid md:grid-cols-3 gap-4">
          {posts.map((user: User) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default Main;
