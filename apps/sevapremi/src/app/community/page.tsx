import type { Metadata } from "next";
import { PostFeed } from "@platform/community";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Community",
  description: "Connect, share, and grow with the SaSarjan community.",
};

export default function CommunityPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <header className="mb-10 text-center">
            <h1 className="text-4xl font-bold text-foreground mb-3">Community Feed</h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Connect, share, and grow with the SaSarjan community. Share your stories, ideas, and opportunities.
            </p>
          </header>
          <PostFeed />
        </div>
      </main>
    </div>
  );
}
