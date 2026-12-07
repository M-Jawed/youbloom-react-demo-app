import type { User } from "@/types";

type GetUsersResult =
  | { success: true; message: string; users: User[] }
  | { success: false; message: string; users?: undefined };

export const getUsers = async (): Promise<GetUsersResult> => {
  "use cache";
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!res.ok) {
      return { success: false, message: "Failed to fetch users." };
    }
    const data: User[] = await res.json();

    return { success: true, message: "Users fetched", users: data };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : String(error),
    };
  }
};
