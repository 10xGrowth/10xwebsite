import type { Metadata } from "next";
import { DirectoryListing } from "@platform/community";

export const metadata: Metadata = { title: "Fellowships", description: "Fellowship and funding opportunities." };

export default function FellowshipsPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <DirectoryListing
            postType="fellowship"
            title="Fellowships & Grants"
            description="Fellowship programs, grants and funding opportunities."
          />
        </div>
      </main>
    </div>
  );
}
