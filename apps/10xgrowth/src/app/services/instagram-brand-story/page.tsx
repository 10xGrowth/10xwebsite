import type { Metadata } from "next";
import InstagramBrandStory from "@/views/InstagramBrandStory";

export const metadata: Metadata = {
    title: "Instagram Brand Story | 10xGrowth",
    description:
        "Narrative-driven visual branding that builds deep audience trust on Instagram. Personal branding, content creation, and community management.",
    alternates: { canonical: "https://10xgrowth.com/services/instagram-brand-story" },
    openGraph: {
        url: "https://10xgrowth.com/services/instagram-brand-story",
        images: [{ url: "https://10xgrowth.com/favicon.png" }],
        type: "website",
        siteName: "10xGrowth",
    },
    twitter: {
        card: "summary_large_image",
        images: ["https://10xgrowth.com/favicon.png"],
    },
};

export default function Page() {
    return <InstagramBrandStory />;
}
