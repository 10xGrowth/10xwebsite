import type { LucideIcon } from "lucide-react";
import {
  BookOpen, Lightbulb, Calendar, Briefcase, GraduationCap,
  Award, TrendingUp, Wrench, BookMarked, AlertCircle, Radio,
} from "lucide-react";
import type { PostType } from "@platform/db";

export interface PostTypeConfig {
  value: PostType;
  label: string;
  icon: LucideIcon;
  color: string;        // Tailwind text color class
  bgColor: string;      // Tailwind bg color class
  description: string;
}

export const POST_TYPE_CONFIGS: PostTypeConfig[] = [
  {
    value: "knowledge",
    label: "Knowledge",
    icon: BookOpen,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    description: "Share insights, tips, or expertise",
  },
  {
    value: "story",
    label: "Story",
    icon: BookMarked,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    description: "Share your journey or experience",
  },
  {
    value: "idea",
    label: "Idea",
    icon: Lightbulb,
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
    description: "Share an idea or concept",
  },
  {
    value: "event",
    label: "Event",
    icon: Calendar,
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
    description: "Announce or promote an event",
  },
  {
    value: "job",
    label: "Job",
    icon: Briefcase,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
    description: "Post a job opportunity",
  },
  {
    value: "internship",
    label: "Internship",
    icon: GraduationCap,
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
    description: "Post an internship opportunity",
  },
  {
    value: "fellowship",
    label: "Fellowship",
    icon: Award,
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
    description: "Post a fellowship or grant",
  },
  {
    value: "investment",
    label: "Investment",
    icon: TrendingUp,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    description: "Share investment opportunities",
  },
  {
    value: "solution",
    label: "Solution",
    icon: Wrench,
    color: "text-indigo-500",
    bgColor: "bg-indigo-500/10",
    description: "Share a solution to a problem",
  },
  {
    value: "learning",
    label: "Learning",
    icon: BookOpen,
    color: "text-teal-500",
    bgColor: "bg-teal-500/10",
    description: "Share a learning resource",
  },
  {
    value: "problem",
    label: "Problem",
    icon: AlertCircle,
    color: "text-red-500",
    bgColor: "bg-red-500/10",
    description: "Describe a problem seeking solutions",
  },
  {
    value: "circle_update",
    label: "Circle Update",
    icon: Radio,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    description: "Post an update from your Circle",
  },
];

export function getPostTypeConfig(value: string): PostTypeConfig {
  return (
    POST_TYPE_CONFIGS.find((c) => c.value === value) ?? {
      value: "story" as PostType,
      label: value,
      icon: BookMarked,
      color: "text-muted-foreground",
      bgColor: "bg-muted",
      description: "",
    }
  );
}
