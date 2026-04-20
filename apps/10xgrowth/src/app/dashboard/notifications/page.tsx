import { Metadata } from "next";
import NotificationsWrapper from "./NotificationsWrapper";

export const metadata: Metadata = {
  title: "Notifications | 10xGrowth Dashboard",
  description: "View and manage your business alerts.",
};

export default function NotificationsPage() {
  return <NotificationsWrapper />;
}
