import type { Metadata } from "next";
import HappyAjay from "@/views/HappyAjay";
import ceoImage from "@/assets/ceo.png";

export const metadata: Metadata = {
  title: "Happy Ajay | Growth Accelerator",
  description:
    "Meet Happy Ajay, Growth Accelerator at 10xGrowth. Helping founders and businesses build scalable growth engines through systems, strategy, and execution.",
  alternates: { canonical: "https://10xgrowth.com/Happy-Ajay" },
  openGraph: {
    url: "https://10xgrowth.com/Happy-Ajay",
    type: "profile",
    title: "Happy Ajay | Growth Accelerator | 10xGrowth",
    description:
      "Helping founders and businesses build scalable growth engines through systems, revenue strategy, and go-to-market execution.",
    images: [
      {
        url: ceoImage.src,
        width: ceoImage.width,
        height: ceoImage.height,
        alt: "Happy Ajay",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Happy Ajay | Growth Accelerator | 10xGrowth",
    description:
      "Helping founders and businesses build scalable growth engines through systems, revenue strategy, and go-to-market execution.",
    images: [ceoImage.src],
  },
};

export default function Page() {
  return <HappyAjay />;
}
