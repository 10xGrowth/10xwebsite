import type { Metadata } from "next";
import { Signup } from "@platform/auth";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Join the SaSarjan ecosystem and co-create collective prosperity.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <Signup 
      containerClassName="pt-32 bg-transparent" 
      cardClassName="bg-white/5 backdrop-blur-md border-white/10 shadow-2xl"
    />
  );
}
