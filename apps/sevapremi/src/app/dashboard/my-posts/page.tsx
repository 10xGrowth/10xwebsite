import type { Metadata } from "next";
import MyPostsWrapper from "./MyPostsWrapper";

export const metadata: Metadata = {
  title: "My Posts",
  description: "Manage all your community posts.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <MyPostsWrapper />;
}
