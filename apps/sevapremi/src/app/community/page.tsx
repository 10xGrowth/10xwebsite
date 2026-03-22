import type { Metadata } from "next";
import { PostFeed } from "@platform/community";

export const metadata: Metadata = {
  title: "Community",
  description: "Connect with changemakers, share stories, and grow with the SevaPremi community.",
};

export default function CommunityPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <header className="mb-10 text-center">
            <h1 className="text-4xl font-bold text-foreground mb-3">Community Feed</h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Connect with changemakers, share your stories, ideas, and opportunities with the SevaPremi community.
            </p>
          </header>
          <PostFeed />
        </div>
      </main>
    </div>
  );
}
