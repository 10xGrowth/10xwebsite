import type { Metadata } from "next";
import MyPostsWrapper from "./MyPostsWrapper";

export const metadata: Metadata = {
  title: "My Posts | 10xGrowth",
  description: "View and manage all your community posts.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <MyPostsWrapper />;
}
