import { Briefcase, GraduationCap, TrendingUp, Lightbulb, User } from "lucide-react";

export const PROFILE_TYPE_OPTIONS = [
    { value: "entrepreneur", label: "Entrepreneur", slug: "entrepreneur" },
    { value: "investor", label: "Investor", slug: "investor" },
    { value: "student", label: "Student", slug: "student" },
    { value: "professional", label: "Professional", slug: "professional" },
] as const;

export const TYPE_ICONS: Record<string, React.ElementType> = {
  entrepreneur: Lightbulb,
  investor: TrendingUp,
  student: GraduationCap,
  professional: Briefcase,
};

export const TYPE_COLORS: Record<string, string> = {
  entrepreneur: "bg-amber-100 text-amber-700",
  investor: "bg-emerald-100 text-emerald-700",
  student: "bg-blue-100 text-blue-700",
  professional: "bg-purple-100 text-purple-700",
};

export * from "@platform/config";

