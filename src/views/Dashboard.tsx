'use client';

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { useGlobalProfile, useUserProfiles } from "@/hooks/use-profile";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { User, Shield, Zap, TrendingUp, BarChart3, Briefcase, GraduationCap, Lightbulb, ArrowRight } from "lucide-react";
import Link from "next/link";

const stats = [
  { label: "Growth Index", value: "92%", icon: TrendingUp, color: "text-emerald-500" },
  { label: "Action Items", value: "8", icon: Zap, color: "text-amber-500" },
  { label: "Security Status", value: "Protected", icon: Shield, color: "text-blue-500" },
  { label: "Analytics", value: "Verified", icon: BarChart3, color: "text-purple-500" },
];

const typeIcons: Record<string, React.ElementType> = {
  entrepreneur: Lightbulb,
  investor: TrendingUp,
  student: GraduationCap,
  professional: Briefcase,
};

const typeColors: Record<string, string> = {
  entrepreneur: "bg-amber-100 text-amber-700",
  investor: "bg-emerald-100 text-emerald-700",
  student: "bg-blue-100 text-blue-700",
  professional: "bg-purple-100 text-purple-700",
};

export default function Dashboard() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const { profile } = useGlobalProfile();
  const { profiles: userProfiles, loading: profilesLoading } = useUserProfiles();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[hsl(var(--blue-tech))]" />
      </div>
    );
  }

  if (!user) return null;

  const displayName = profile?.fullName || user.user_metadata?.full_name || user.email?.split("@")[0];

  return (
    <div className="min-h-screen bg-slate-50 pt-24">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Welcome back, {displayName}!
          </h1>
          <p className="text-slate-500 text-lg">
            Your growth engine is running at peak performance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4"
            >
              <div className={`p-3 rounded-xl bg-slate-50 ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-400">{stat.label}</p>
                <p className="text-xl font-bold text-slate-900">{stat.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* My Profiles Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-900 flex items-center">
              <User className="mr-3 text-[hsl(var(--blue-tech))]" /> My Profiles
            </h2>
            <Link href="/profile">
              <Button variant="outline" size="sm">
                Manage Profiles <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          {profilesLoading ? (
            <p className="text-slate-400">Loading...</p>
          ) : userProfiles.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-slate-500 mb-4">You haven't created any profiles yet.</p>
              <Link href="/profile">
                <Button className="bg-[hsl(var(--blue-tech))] text-white">Create Your First Profile</Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {userProfiles.map((p) => {
                const typeSlug = (p as any).profile_type?.slug || "";
                const Icon = typeIcons[typeSlug] || User;
                const colorClass = typeColors[typeSlug] || "bg-slate-100 text-slate-700";

                return (
                  <div key={p.id} className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors">
                    <div className={`p-3 rounded-xl ${colorClass}`}>
                      <Icon size={20} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-slate-900 truncate">{p.title}</p>
                        {p.isPrimary && (
                          <span className="text-xs bg-[hsl(var(--blue-tech))]/10 text-[hsl(var(--blue-tech))] px-2 py-0.5 rounded-full shrink-0">Primary</span>
                        )}
                      </div>
                      <p className="text-sm text-slate-500 capitalize">{(p as any).profile_type?.label}</p>
                      {p.organization && <p className="text-xs text-slate-400 truncate">{p.organization}</p>}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Account Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[hsl(var(--orange-action))]/5 blur-[80px] -mr-32 -mt-32 rounded-full" />

          <div className="relative z-10">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
              <User className="mr-3 text-[hsl(var(--blue-tech))]" /> Account Information
            </h2>

            <div className="space-y-4 max-w-xl">
              <div className="flex justify-between py-3 border-b border-slate-50">
                <span className="text-slate-500">Email</span>
                <span className="text-slate-900 font-medium">{user.email}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-slate-50">
                <span className="text-slate-500">Full Name</span>
                <span className="text-slate-900 font-medium">{displayName}</span>
              </div>
              {profile?.phone && (
                <div className="flex justify-between py-3 border-b border-slate-50">
                  <span className="text-slate-500">Phone</span>
                  <span className="text-slate-900 font-medium">{profile.phone}</span>
                </div>
              )}
              {profile?.location && (
                <div className="flex justify-between py-3 border-b border-slate-50">
                  <span className="text-slate-500">Location</span>
                  <span className="text-slate-900 font-medium">{profile.location}</span>
                </div>
              )}
            </div>

            <div className="flex gap-3 mt-8">
              <Link href="/profile">
                <Button className="bg-[hsl(var(--blue-tech))] text-white px-8">Edit Profile</Button>
              </Link>
              <Button variant="outline" onClick={() => router.push("/")}>Return Home</Button>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
