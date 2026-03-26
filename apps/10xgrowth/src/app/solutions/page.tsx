import type { Metadata } from 'next';
import { DirectoryListing } from "@platform/community";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Browse business solutions and innovations in the 10xGrowth ecosystem.",
};

export default function SolutionsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navigation />
      <main className="flex-1 pt-32 pb-20 px-6">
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
      <Footer />
    </div>
  );
}
