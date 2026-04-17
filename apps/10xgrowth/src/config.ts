import type { AppConfig } from "@platform/config";
import logoImg from "@/assets/logo.png";

export const appConfig: AppConfig = {
  slug: "10xgrowth",
  name: "10xGrowth",
  domain: "10xgrowth.com",
  logo: logoImg,
  email: "info@10xgrowth.com",
  auth: { google: true },
  allowedProfileTypes: ["entrepreneur", "investor", "professional", "student"],
  features: {
    stories: {
      enabled: false,
      route: "/stories",
      navLabel: "Stories",
      title: "Stories",
      description: "Share quick growth updates with the 10xGrowth network.",
    },
    community: {
      enabled: true,
      route: "/community",
      navLabel: "Community",
      title: "Community Feed",
      description: "Share stories, ideas, opportunities and insights with the 10xGrowth community.",
      allowCrossApp: false,
      allowMultiImage: true,
      allowedPostTypes: ["story", "idea", "knowledge", "job", "problem", "solution", "investment"],
      composerTitle: "Share with the 10xGrowth Community",
      composerPlaceholder: "What's on your mind? Share an idea, story, or opportunity...",
    },
    circles: {
      enabled: false,
      route: "/circles",
      navLabel: "Circles",
      title: "Circles",
      description: "Create or join focused peer groups.",
    },
    chat: {
      enabled: true,
      route: "/chat",
      navLabel: "AI Advisor",
      title: "10xGrowth AI Advisor",
      description: "Get product, growth, and operating-system guidance from the shared chat module.",
    },
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/#services" },
    { label: "Process", href: "/#process" },
    { label: "Why Us", href: "/#why-us" },
    { label: "Team", href: "/#team" },
    { label: "About Us", href: "/about" },
    { label: "Community", href: "/community", feature: "community" },
    {
      label: "Directories",
      href: "/jobs",
      children: [
        { label: "Jobs", href: "/jobs" },
        { label: "Problems", href: "/problems" },
        { label: "Solutions", href: "/solutions" },
      ],
    },
  ],
};
