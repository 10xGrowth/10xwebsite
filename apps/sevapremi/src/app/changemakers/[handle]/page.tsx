import type { Metadata } from "next";
import { InterviewView } from "@platform/interviews";

export const metadata: Metadata = {
  title: "Changemaker Interview",
  description: "Read this changemaker's story, work, and how you can support them.",
};

export default async function ChangemakerPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  return (
    <main className="min-h-screen pt-28 pb-16">
      <InterviewView handle={handle} />
    </main>
  );
}
