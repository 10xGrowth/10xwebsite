import type { Metadata } from "next";
import { DirectoryListing } from "@platform/community";

export const metadata: Metadata = {
  title: "Jobs",
  description: "Browse job opportunities in the 10xGrowth ecosystem.",
};

export default function JobsPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <DirectoryListing
            postType="job"
            title="Job Board"
            description="Discover career opportunities within the 10xGrowth ecosystem."
            searchPlaceholder="Search jobs by title, company..."
            facets={[
              {
                label: "Job Type",
                key: "jobType",
                metadataKey: "jobType",
                options: [
                  { label: "Full-time", value: "full-time" },
                  { label: "Part-time", value: "part-time" },
                  { label: "Contract", value: "contract" },
                  { label: "Remote", value: "remote" },
                ],
              },
            ]}
          />
        </div>
      </main>
    </div>
  );
}
