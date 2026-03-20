import type { Metadata } from "next";
import { LandingPage } from "./LandingPage";

export const metadata: Metadata = {
  title: "SevaPremi | Collective Action Platform",
  description:
    "Form Circles around causes you care about. Organize volunteers, track milestones, raise funds, and create real impact.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return <LandingPage />;
}
