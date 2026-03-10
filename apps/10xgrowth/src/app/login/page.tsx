import type { Metadata } from "next";
import { Login } from "@platform/auth";

export const metadata: Metadata = {
  title: "Login | 10xGrowth",
  description: "Sign in to your 10xGrowth account.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Login />;
}
