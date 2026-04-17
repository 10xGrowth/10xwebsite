import type { Metadata } from "next";
import { MyInterviewPage } from "./MyInterviewPage";

export const metadata: Metadata = {
  title: "My Interview",
  description: "Write and publish your Changemaker interview.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <MyInterviewPage />;
}
