import type { Metadata } from "next";
import { DirectoryListing } from "@platform/community";

export const metadata: Metadata = { title: "Internships", description: "Internship opportunities in the SaSarjan ecosystem." };

export default function InternshipsPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <DirectoryListing
            postType="internship"
            title="Internships"
            description="Internship opportunities for students and fresh graduates."
            facets={[
              { label: "Duration", key: "duration", metadataKey: "duration", options: [
                { label: "1 month", value: "1 month" },
                { label: "2 months", value: "2 months" },
                { label: "3 months", value: "3 months" },
                { label: "6 months", value: "6 months" },
              ]},
            ]}
          />
        </div>
      </main>
    </div>
  );
}
