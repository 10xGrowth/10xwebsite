import type { Metadata } from "next";
import LoginPage from "./LoginPage";

export const metadata: Metadata = {
  title: "Log In",
  description:
    "Log in or sign up for SaSarjan to access the collective prosperity ecosystem. Connect, contribute, and co-create shared value.",
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: "/login",
  },
};

export default function Page() {
  return <LoginPage />;
}
