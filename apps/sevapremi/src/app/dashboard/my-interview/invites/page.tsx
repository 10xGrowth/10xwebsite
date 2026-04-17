import type { Metadata } from "next";
import { MyInvitesPage } from "./MyInvitesPage";

export const metadata: Metadata = {
  title: "My Invites",
  description: "Invite changemakers to share their story on SevaPremi.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <MyInvitesPage />;
}
