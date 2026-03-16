import type { Metadata } from "next";
import { ResetPassword } from "@platform/auth";

export const metadata: Metadata = {
  title: "Reset Password",
  description: "Set a new password for your 10XGrowth account.",
};

export default function Page() {
  return (
    <ResetPassword 
      containerClassName="pt-32 bg-transparent" 
      cardClassName="bg-white/5 backdrop-blur-md border-white/10 shadow-2xl"
    />
  );
}
