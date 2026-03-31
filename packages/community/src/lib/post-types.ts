import type { LucideIcon } from "lucide-react";
import {
  BookOpen, Lightbulb, Calendar, Briefcase, GraduationCap,
  Award, TrendingUp, Wrench, BookMarked, AlertCircle, Radio,
} from "lucide-react";
import type { PostType } from "@platform/db";

export interface ResponseConfig {
  enabled: boolean;        // default for new posts of this type
  ctaLabel: string;        // button text: "Register" | "Apply" | "Respond"
  ctaVerb: string;         // submit button: "Register" | "Apply" | "Submit"
  responsesLabel: string;  // plural noun: "Registrations" | "Applications" | "Responses"
  formTitle: string;       // dialog title: "Register for this Event"
}

export interface PostTypeConfig {
  value: PostType;
  label: string;
  icon: LucideIcon;
  color: string;        // Tailwind text color class
  bgColor: string;      // Tailwind bg color class
  description: string;
  responseConfig: ResponseConfig;
}

export const POST_TYPE_CONFIGS: PostTypeConfig[] = [
  {
    value: "knowledge",
    label: "Knowledge",
    icon: BookOpen,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    description: "Share insights, tips, or expertise",
    responseConfig: { enabled: true, ctaLabel: "Respond", ctaVerb: "Submit", responsesLabel: "Responses", formTitle: "Respond to this Knowledge Post" },
  },
  {
    value: "story",
    label: "Story",
    icon: BookMarked,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    description: "Share your journey or experience",
    responseConfig: { enabled: true, ctaLabel: "Respond", ctaVerb: "Submit", responsesLabel: "Responses", formTitle: "Respond to this Story" },
  },
  {
    value: "idea",
    label: "Idea",
    icon: Lightbulb,
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
    description: "Share an idea or concept",
    responseConfig: { enabled: true, ctaLabel: "Respond", ctaVerb: "Submit", responsesLabel: "Responses", formTitle: "Respond to this Idea" },
  },
  {
    value: "event",
    label: "Event",
    icon: Calendar,
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
    description: "Announce or promote an event",
    responseConfig: { enabled: true, ctaLabel: "Register", ctaVerb: "Register", responsesLabel: "Registrations", formTitle: "Register for this Event" },
  },
  {
    value: "job",
    label: "Job",
    icon: Briefcase,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
    description: "Post a job opportunity",
    responseConfig: { enabled: true, ctaLabel: "Apply", ctaVerb: "Apply", responsesLabel: "Applications", formTitle: "Apply for this Job" },
  },
  {
    value: "internship",
    label: "Internship",
    icon: GraduationCap,
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
    description: "Post an internship opportunity",
    responseConfig: { enabled: true, ctaLabel: "Apply", ctaVerb: "Apply", responsesLabel: "Applications", formTitle: "Apply for this Internship" },
  },
  {
    value: "fellowship",
    label: "Fellowship",
    icon: Award,
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
    description: "Post a fellowship or grant",
    responseConfig: { enabled: true, ctaLabel: "Apply", ctaVerb: "Apply", responsesLabel: "Applications", formTitle: "Apply for this Fellowship" },
  },
  {
    value: "investment",
    label: "Investment",
    icon: TrendingUp,
    color: "text-green-500",
    bgColor: "bg-green-500/10",
    description: "Share investment opportunities",
    responseConfig: { enabled: true, ctaLabel: "Express Interest", ctaVerb: "Submit", responsesLabel: "Interests", formTitle: "Express Interest in this Investment" },
  },
  {
    value: "solution",
    label: "Solution",
    icon: Wrench,
    color: "text-indigo-500",
    bgColor: "bg-indigo-500/10",
    description: "Share a solution to a problem",
    responseConfig: { enabled: true, ctaLabel: "Respond", ctaVerb: "Submit", responsesLabel: "Responses", formTitle: "Respond to this Solution" },
  },
  {
    value: "learning",
    label: "Learning",
    icon: BookOpen,
    color: "text-teal-500",
    bgColor: "bg-teal-500/10",
    description: "Share a learning resource",
    responseConfig: { enabled: true, ctaLabel: "Respond", ctaVerb: "Submit", responsesLabel: "Responses", formTitle: "Respond to this Learning Resource" },
  },
  {
    value: "problem",
    label: "Problem",
    icon: AlertCircle,
    color: "text-red-500",
    bgColor: "bg-red-500/10",
    description: "Describe a problem seeking solutions",
    responseConfig: { enabled: true, ctaLabel: "Propose Solution", ctaVerb: "Submit", responsesLabel: "Proposals", formTitle: "Propose a Solution" },
  },
  {
    value: "circle_update",
    label: "Circle Update",
    icon: Radio,
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
    description: "Post an update from your Circle",
    responseConfig: { enabled: false, ctaLabel: "", ctaVerb: "", responsesLabel: "", formTitle: "" },
  },
];

export function getResponseConfig(postType: string): ResponseConfig | null {
  const config = POST_TYPE_CONFIGS.find((c) => c.value === postType);
  if (!config || !config.responseConfig.enabled) return null;
  return config.responseConfig;
}

export function getPostTypeConfig(value: string): PostTypeConfig {
  return (
    POST_TYPE_CONFIGS.find((c) => c.value === value) ?? {
      value: "story" as PostType,
      label: value,
      icon: BookMarked,
      color: "text-muted-foreground",
      bgColor: "bg-muted",
      description: "",
      responseConfig: { enabled: false, ctaLabel: "", ctaVerb: "", responsesLabel: "", formTitle: "" },
    }
  );
}
