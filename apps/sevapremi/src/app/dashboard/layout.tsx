'use client';

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth, ProfileOnboarding, useUserProfiles } from "@platform/auth";
import { Loader2 } from "lucide-react";

export default function SevaPremiDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { profiles, loading: profilesLoading, refetch } = useUserProfiles();

  useEffect(() => {
    if (!authLoading && !user) router.push("/login");
  }, [user, authLoading, router]);

  if (authLoading || profilesLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return null;

  // Hard gate: no profiles → onboarding wizard
  if (profiles.length === 0) {
    return <ProfileOnboarding onComplete={refetch} />;
  }

  return <>{children}</>;
}
