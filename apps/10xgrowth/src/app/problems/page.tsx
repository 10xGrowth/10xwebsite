import type { Metadata } from "next";
import { DirectoryListing } from "@platform/community";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Problems",
  description: "Browse business problems and challenges in the 10xGrowth ecosystem.",
};

export default function ProblemsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navigation />
      <main className="flex-1 pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <DirectoryListing
            postType="problem"
            title="Problems Directory"
            description="Real-world problems seeking innovative solutions."
            searchPlaceholder="Search by domain, description..."
            facets={[
              {
                label: "Status",
                key: "status",
                metadataKey: "status",
                options: [
                  { label: "Open", value: "open" },
                  { label: "In Progress", value: "in-progress" },
                  { label: "Solved", value: "solved" },
                ],
              },
              {
                label: "Severity",
                key: "severity",
                metadataKey: "severity",
                options: [
                  { label: "Low", value: "low" },
                  { label: "Medium", value: "medium" },
                  { label: "High", value: "high" },
                  { label: "Critical", value: "critical" },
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
