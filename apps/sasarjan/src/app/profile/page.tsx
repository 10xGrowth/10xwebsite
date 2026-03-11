import type { Metadata } from "next";
import { Profile } from "@platform/auth";

export const metadata: Metadata = {
  title: "My Profile",
  description: "Manage your SaSarjan profile and account settings.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Profile containerClassName="pt-32 bg-transparent" />;
}
