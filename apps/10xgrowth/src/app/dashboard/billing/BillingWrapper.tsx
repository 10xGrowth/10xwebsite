'use client';

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@platform/auth";
import { BillingView } from "@/views/BillingPage";

export default function BillingWrapper() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && !user) router.push("/login");
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary" />
      </div>
    );
  }

  return <BillingView />;
}
