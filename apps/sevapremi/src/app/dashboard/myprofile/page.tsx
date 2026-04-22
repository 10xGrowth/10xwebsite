import type { Metadata } from "next";
import { Profile } from "@platform/auth";

export const metadata: Metadata = {
  title: "My Profile",
  robots: { index: false, follow: false },
};

export default function MyProfilePage() {
  return (
    <div className="p-6">
      <div className="bg-card rounded-3xl border border-border shadow-sm overflow-hidden">
        <Profile containerClassName="pt-6 pb-12 bg-transparent" />
      </div>
    </div>
  );
}
