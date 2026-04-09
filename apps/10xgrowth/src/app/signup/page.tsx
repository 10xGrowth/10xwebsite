import type { Metadata } from "next";
import { Signup } from "@platform/auth";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create your 10xGrowth account.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Signup />;
}
