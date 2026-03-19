import type { Metadata } from "next";
import { DirectoryListing } from "@platform/community";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Browse solutions built by the 10xGrowth community.",
};

export default function SolutionsPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <DirectoryListing
            postType="solution"
            title="Solutions Directory"
            description="Innovative solutions from the 10xGrowth community."
            searchPlaceholder="Search by category, problem solved..."
            facets={[
              {
                label: "Category",
                key: "category",
                metadataKey: "category",
                options: [
                  { label: "SaaS", value: "saas" },
                  { label: "EdTech", value: "edtech" },
                  { label: "FinTech", value: "fintech" },
                  { label: "HealthTech", value: "healthtech" },
                  { label: "Other", value: "other" },
                ],
              },
            ]}
          />
        </div>
      </main>
    </div>
  );
}
