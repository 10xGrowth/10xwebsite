import type { Metadata } from "next";
import { DirectoryListing } from "@platform/community";

export const metadata: Metadata = { title: "Solutions", description: "Solutions from the SaSarjan community." };

export default function SolutionsPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <DirectoryListing
            postType="solution"
            title="Solutions Directory"
            description="Innovative solutions from the SaSarjan community."
          />
        </div>
      </main>
    </div>
  );
}
