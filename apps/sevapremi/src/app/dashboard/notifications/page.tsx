import { Metadata } from "next";
import NotificationsWrapper from "./NotificationsWrapper";

export const metadata: Metadata = {
  title: "Notifications | SevaPremi Dashboard",
  description: "View and manage your notifications.",
};

export default function NotificationsPage() {
  return <NotificationsWrapper />;
}
