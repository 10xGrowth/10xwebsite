import type { Metadata } from "next";
import { AcceptInviteView } from "@platform/interviews";

export const metadata: Metadata = {
  title: "You've been invited",
  description: "Accept your invite to share your Changemaker story on SevaPremi.",
  robots: { index: false, follow: false },
};

export default async function InvitePage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  return (
    <main className="min-h-screen pt-28 pb-16 px-6">
      <AcceptInviteView token={token} />
    </main>
  );
}
