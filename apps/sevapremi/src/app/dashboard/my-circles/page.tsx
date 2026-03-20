import type { Metadata } from "next";
import { MyCirclesPage } from "./MyCirclesPage";

export const metadata: Metadata = {
  title: "My Circles",
  description: "View and manage the Circles you have joined or created.",
};

export default function MyCircles() {
  return <MyCirclesPage />;
}
