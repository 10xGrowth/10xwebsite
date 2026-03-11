import type { Metadata } from "next";
import { Login } from "@platform/auth";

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
  return (
    <Login 
      containerClassName="pt-32 bg-transparent" 
      cardClassName="bg-white/5 backdrop-blur-md border-white/10 shadow-2xl"
    />
  );
}
