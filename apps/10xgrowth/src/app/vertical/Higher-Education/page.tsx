import type { Metadata } from "next";
import HigherEducation from "@/views/HigherEducation";

export const metadata: Metadata = {
    title: "Higher Education | 10xGrowth",
    description:
        "10xGrowth helps Higher Education Institutions produce work-ready graduates, equip future leaders, deliver student-centered education, and conduct high-impact research. Led by Prof. David Wittenberg, Chief Innovation Officer.",
    alternates: {
        canonical: "https://10xgrowth.com/vertical/Higher-Education",
    },
    openGraph: {
        title: "Taking Higher Education Institutions to the Next Level | 10xGrowth",
        description:
            "Transform your HEI with faculty development, curriculum design, research planning, and stakeholder relations — led by Prof. David Wittenberg.",
        type: "website",
        url: "https://10xgrowth.com/vertical/Higher-Education",
    },
    twitter: {
        card: "summary_large_image",
        title: "Higher Education | 10xGrowth",
        description:
            "Helping Indian HEIs reach world-class standards — led by Prof. David Wittenberg, Chief Innovation Officer at 10xGrowth.",
    },
};

export default function Page() {
    return <HigherEducation />;
}
