import { Briefcase, GraduationCap, TrendingUp, Lightbulb, User, HeartHandshake, HandCoins, Star, Rocket, Building2, Users } from "lucide-react";

export const PROFILE_TYPE_OPTIONS = [
    { value: "change-leader", label: "ChangeLeader", slug: "change-leader" },
    { value: "volunteer", label: "Volunteer", slug: "volunteer" },
    { value: "donor", label: "Donor", slug: "donor" },
    { value: "expert", label: "Expert", slug: "expert" },
    { value: "innovator", label: "Innovator", slug: "innovator" },
    { value: "startup", label: "Startup Founder", slug: "startup" },
    { value: "ngo-founder", label: "NGO Founder", slug: "ngo-founder" },
    { value: "ngo-staff", label: "NGO Staff", slug: "ngo-staff" },
    { value: "sevapremi-member", label: "SevaPremi Member", slug: "sevapremi-member" },
] as const;

export const TYPE_ICONS: Record<string, React.ElementType> = {
  "change-leader": Star,
  "volunteer": HeartHandshake,
  "donor": HandCoins,
  "expert": Briefcase,
  "innovator": Rocket,
  "startup": Lightbulb,
  "ngo-founder": Building2,
  "ngo-staff": Users,
  "sevapremi-member": User,
  // legacy fallbacks
  entrepreneur: Lightbulb,
  investor: TrendingUp,
  student: GraduationCap,
  professional: Briefcase,
};

export const TYPE_COLORS: Record<string, string> = {
  "change-leader": "bg-amber-100 text-amber-700",
  "volunteer": "bg-green-100 text-green-700",
  "donor": "bg-rose-100 text-rose-700",
  "expert": "bg-blue-100 text-blue-700",
  "innovator": "bg-purple-100 text-purple-700",
  "startup": "bg-amber-100 text-amber-700",
  "ngo-founder": "bg-teal-100 text-teal-700",
  "ngo-staff": "bg-sky-100 text-sky-700",
  "sevapremi-member": "bg-orange-100 text-orange-700",
  // legacy fallbacks
  entrepreneur: "bg-amber-100 text-amber-700",
  investor: "bg-emerald-100 text-emerald-700",
  student: "bg-blue-100 text-blue-700",
  professional: "bg-purple-100 text-purple-700",
};

export * from "@platform/config";

