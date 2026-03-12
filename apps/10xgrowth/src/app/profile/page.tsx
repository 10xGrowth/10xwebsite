import type { Metadata } from "next";
import ProfilePage from "@/views/ProfilePage";

export const metadata: Metadata = {
  title: "My Profile | 10xGrowth",
  description: "Manage your profile and identities across apps.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ProfilePage />;
}
