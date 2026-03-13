import type { Metadata } from "next";
import ContactPage from "./ContactPage";

export const metadata: Metadata = {
  title: "Contact Us | Let's Build Together",
  description:
    "Get in touch with SaSarjan. Whether you have a question, a partnership idea, or want to collaborate on collective prosperity, we are here to listen.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    url: "/contact",
    title: "Contact SaSarjan | Let's Build Together",
    description:
      "Get in touch with SaSarjan. Whether you have a question, a partnership idea, or want to collaborate on collective prosperity, we are here to listen.",
    type: "website",
  },
};

export default function Page() {
  return <ContactPage />;
}
