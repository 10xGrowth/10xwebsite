import type { Metadata } from "next";
import BookmarksWrapper from "./BookmarksWrapper";

export const metadata: Metadata = {
  title: "Bookmarks | 10xGrowth",
  description: "View and manage all your saved community posts.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <BookmarksWrapper />;
}
