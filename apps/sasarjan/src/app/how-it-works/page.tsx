import type { Metadata } from "next";
import HowItWorksPage from "./HowItWorksPage";

export const metadata: Metadata = {
  title: "How It Works | Co-Learn, Co-Build, Co-Earn, Co-Create",
  description:
    "Discover how the SaSarjan ecosystem works. A collaborative pathway for individuals to grow through learning, building, earning, and creating together.",
  alternates: {
    canonical: "/how-it-works",
  },
  openGraph: {
    url: "/how-it-works",
    title: "How the SaSarjan Ecosystem Works",
    description:
      "A collaborative pathway for individuals to grow through learning, building, earning, and creating together.",
    type: "website",
  },
};

export default function Page() {
  return <HowItWorksPage />;
}
