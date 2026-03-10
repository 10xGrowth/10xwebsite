import type { Metadata } from "next";
import InstagramBrandStory from "@/views/InstagramBrandStory";

export const metadata: Metadata = {
  title: "Instagram Brand Story — Visual Branding & Content Strategy",
  description:
    "Build deep audience trust with 10xGrowth's narrative-driven Instagram branding. Personal brand strategy, visual content creation, and community management for business growth.",
  alternates: { canonical: "https://10xgrowth.com/services/instagram-brand-story" },
  openGraph: {
    url: "https://10xgrowth.com/services/instagram-brand-story",
    title: "Instagram Brand Story | 10xGrowth",
    description:
      "Narrative-driven visual branding that builds deep audience trust on Instagram.",
  },
};

export default function Page() {
    return <InstagramBrandStory />;
}
