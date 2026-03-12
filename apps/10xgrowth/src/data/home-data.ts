import {
  Network,
  BarChart3,
  MessageSquare,
  Layers,
  Target,
  Zap,
  Users,
  type LucideIcon,
} from "lucide-react";

export interface TeamMember {
  name: string;
  role: string;
  imgSrc: string;
  linkedin: string;
  profileLink?: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  delay: number;
  href: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  desc: string;
}

export const taglines = ["Your Growth Partner", "The Future of B2B Growth", "Scalable Systems"];

export const processSteps: ProcessStep[] = [
  { step: "01", title: "Discover", desc: "We deep dive into your business to identify bottlenecks and opportunities." },
  { step: "02", title: "Strategize", desc: "Developing a custom roadmap tailored to your specific growth goals." },
  { step: "03", title: "Execute", desc: "Hands-on implementation of technology, teams, and processes." },
  { step: "04", title: "Optimize", desc: "Continuous data monitoring and refinement for maximum ROI." },
];

export const whyUsPoints = [
  "Adaptive strategies that evolve with market changes",
  "Resource-efficient scaling (doing more with less)",
  "Symbiotic partnerships that create mutual value",
];

export const services: ServiceItem[] = [
  {
    title: "Growth Operating System",
    description: "A unified infrastructure that adapts and evolves with your scaling needs.",
    icon: Network,
    color: "hsl(var(--blue-tech))",
    delay: 0.1,
    href: "/services/growth-operating-system",
  },
  {
    title: "David: Innovation, Strategy & Leadership",
    description: "Prof. David Wittenberg's approach to turning insight into innovation, strategy, and measurable leadership outcomes.",
    icon: Zap,
    color: "hsl(var(--orange-action))",
    delay: 0.2,
    href: "/David-Innovation-Strategy-Leadership",
  },
  {
    title: "Zoho Business Operating System",
    description: "Full-stack tech automation to streamline your entire business workflow.",
    icon: Users,
    color: "hsl(var(--green-growth))",
    delay: 0.3,
    href: "/services/zoho-business-operating-system",
  },
  {
    title: "Whatsapp Growth Engine",
    description: "Leverage high-intent conversational channels for exponential reach.",
    icon: Layers,
    color: "#9C27B0",
    delay: 0.4,
    href: "/services/whatsapp-growth-engine",
  },
  {
    title: "Revenue Focused Digital Marketing",
    description: "Performance-led marketing strategies designed for maximum ROI.",
    icon: BarChart3,
    color: "#E91E63",
    delay: 0.5,
    href: "/services/performance-marketing",
  },
  {
    title: "Instagram Brand Story",
    description: "Narrative-driven visual branding that builds deep audience trust.",
    icon: MessageSquare,
    color: "#00BCD4",
    delay: 0.6,
    href: "/services/instagram-brand-story",
  },
  {
    title: "Growth Studio as a Service - GSaaS",
    description: "Your dedicated innovation lab for continuous scaling and success.",
    icon: Target,
    color: "#FF5722",
    delay: 0.7,
    href: "/services/growth-studio",
  },
];
