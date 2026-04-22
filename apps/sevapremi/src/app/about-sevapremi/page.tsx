import type { Metadata } from "next";
import { LandingPage } from "../LandingPage";

export const metadata: Metadata = {
  title: "About SevaPremi | Collective Action Platform",
  description:
    "Learn about SevaPremi — the platform for forming Circles around causes you care about, organizing volunteers, tracking milestones, raising funds, and creating real impact.",
  alternates: { canonical: "/about-sevapremi" },
};

export default function AboutSevaPremi() {
  return <LandingPage />;
}
