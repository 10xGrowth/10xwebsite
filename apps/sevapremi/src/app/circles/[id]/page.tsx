import type { Metadata } from "next";
import { CircleDetailPage } from "./CircleDetailPage";

export const metadata: Metadata = {
  title: "Circle",
  description: "View circle details, milestones, members, and activity.",
};

export default async function CirclePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <main className="min-h-screen pt-28 pb-16 px-6">
      <CircleDetailPage idOrSlug={id} />
    </main>
  );
}
