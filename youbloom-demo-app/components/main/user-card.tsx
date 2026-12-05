import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import Image from "next/image";
import type { User } from "@/types";

const UserCard = ({ user }: { user: User }) => {
  return (
    <Card className="">
      <CardHeader>
        <div className="relative aspect-video w-full overflow-hidden">
          <Image
            src={"/images/avatar_photo.avif"}
            alt="Image of a girl looking at the camera smiling"
            fill
            className="object-cover"
          />
        </div>
        <CardTitle> {user.name} </CardTitle>
      </CardHeader>
    </Card>
  );
};

export default UserCard;
