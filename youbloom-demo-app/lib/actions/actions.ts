"use server";

export const getPosts = async () => {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!res.ok) return { success: false, message: "Something went wrong" };
    const data = await res.json();

    return { success: true, message: "Posts fetched", posts: data };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : String(error),
    };
  }
};
