import type { Metadata } from "next";
import { GuestDiscoveryPage } from "@/views/GuestDiscoveryPage";

export const metadata: Metadata = {
  title: "SevaPremi | Find Circles Near You",
  description:
    "Discover active Circles, Changeleaders, and volunteers making a difference in your city. Join the collective action movement.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return <GuestDiscoveryPage />;
}
