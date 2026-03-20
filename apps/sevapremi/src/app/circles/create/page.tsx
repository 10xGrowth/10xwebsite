import type { Metadata } from "next";
import { CreateCirclePage } from "./CreateCirclePage";

export const metadata: Metadata = {
  title: "Start a Circle",
  description: "Create a new Circle around a cause you care about.",
};

export default function CreatePage() {
  return (
    <main className="min-h-screen pt-28 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-2xl md:text-3xl font-bold font-heading text-foreground mb-2">
            Start a Circle
          </h1>
          <p className="text-muted-foreground">
            Describe your cause and rally your community.
          </p>
        </div>
        <CreateCirclePage />
      </div>
    </main>
  );
}
