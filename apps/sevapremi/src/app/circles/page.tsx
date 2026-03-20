import type { Metadata } from "next";
import { CircleBrowsePage } from "./CircleBrowsePage";

export const metadata: Metadata = {
  title: "Browse Circles",
  description: "Discover active Circles near you and join causes you care about.",
};

export default function CirclesPage() {
  return (
    <main className="min-h-screen pt-28 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold font-heading text-foreground mb-2">
            Discover Circles
          </h1>
          <p className="text-muted-foreground">
            Find active Circles in your community and join the action.
          </p>
        </div>
        <CircleBrowsePage />
      </div>
    </main>
  );
}
