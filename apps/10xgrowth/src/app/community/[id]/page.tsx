import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostDetail } from "@platform/community";
import { appConfig } from "@/config";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `Post Details`,
    description: `View details for community post ${id}`,
  };
}

export default async function CommunityPostPage({ params }: PageProps) {
  const { id } = await params;

  if (!appConfig.features?.community?.enabled) notFound();

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navigation />
      <main className="flex-1 container max-w-7xl mx-auto px-4 py-8 md:py-12">
        <PostDetail postId={id} />
      </main>
      <Footer />
    </div>
  );
}
