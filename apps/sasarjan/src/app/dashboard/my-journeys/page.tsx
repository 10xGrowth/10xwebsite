import type { Metadata } from "next";
import MyJourneysWrapper from "./MyJourneysWrapper";

export const metadata: Metadata = {
  title: "My Journeys",
  description: "Track and manage your post journeys.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <MyJourneysWrapper />;
}
