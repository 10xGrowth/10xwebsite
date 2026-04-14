import type { Metadata } from "next";
import ActivityWrapper from "./ActivityWrapper";

export const metadata: Metadata = {
  title: "My Activity",
  description: "Track your posts, likes, comments and bookmarks.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ActivityWrapper />;
}
