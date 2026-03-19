import type { Metadata } from "next";
import { DirectoryListing } from "@platform/community";

export const metadata: Metadata = { title: "Problems", description: "Problems seeking solutions." };

export default function ProblemsPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <DirectoryListing
            postType="problem"
            title="Problems Directory"
            description="Real-world problems seeking innovative solutions."
            facets={[
              { label: "Status", key: "status", metadataKey: "status", options: [
                { label: "Open", value: "open" },
                { label: "In Progress", value: "in-progress" },
                { label: "Solved", value: "solved" },
              ]},
            ]}
          />
        </div>
      </main>
    </div>
  );
}
