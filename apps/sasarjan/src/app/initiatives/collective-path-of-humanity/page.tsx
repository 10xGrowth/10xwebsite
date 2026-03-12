import type { Metadata } from "next";
import CollectivePathPage from "./CollectivePathPage";

export const metadata: Metadata = {
  title: "The Collective Path of Humanity | Solving the Unsolved, Together",
  description:
    "Explore how collective intelligence, co-creation, and aligned values can help address complex global challenges. A book by Happy Ajay Sanghani and Dr. Surendra Pathak.",
  alternates: {
    canonical: "/initiatives/collective-path-of-humanity",
  },
  openGraph: {
    url: "/initiatives/collective-path-of-humanity",
    title: "The Collective Path of Humanity | Solving the Unsolved, Together",
    description:
      "Explore how collective intelligence, co-creation, and aligned values can help address complex global challenges and shape a more resilient future.",
    images: ["/images/book-cover.jpg"],
    type: "article",
  },
};

export default function Page() {
  return <CollectivePathPage />;
}
