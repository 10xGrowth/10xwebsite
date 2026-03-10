import Profile from "@/views/Profile";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Profile | 10xGrowth",
  description: "Manage your profile and identities across apps",
};

export default function ProfilePage() {
  return <Profile />;
}
