import type { Metadata } from "next";
import { Login } from "@platform/auth";

export const metadata: Metadata = {
  title: "Log In",
  description:
    "Log in to SevaPremi to join Circles, take action on causes you care about, and create real impact in your community.",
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
