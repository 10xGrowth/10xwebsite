import type { Metadata } from "next";
import { InterviewFeed } from "@platform/interviews";

export const metadata: Metadata = {
  title: "Changemakers",
  description: "Meet the changemakers on SevaPremi — explore their stories, causes, and how you can support them.",
};

export default function ChangemakersPage() {
  return (
    <main className="min-h-screen pt-28 pb-16 px-6">
      <InterviewFeed />
    </main>
  );
}
