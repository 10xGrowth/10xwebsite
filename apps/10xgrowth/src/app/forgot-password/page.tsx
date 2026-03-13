import type { Metadata } from "next";
import { ForgotPassword } from "@platform/auth";

export const metadata: Metadata = {
  title: "Forgot Password",
  description: "Reset your 10XGrowth account password.",
};

export default function Page() {
  return (
    <ForgotPassword 
      containerClassName="pt-32 bg-transparent" 
      cardClassName="bg-white/5 backdrop-blur-md border-white/10 shadow-2xl"
    />
  );
}
