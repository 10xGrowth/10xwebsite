import type { AppConfig } from "@platform/config";
import logoImg from "@/assets/logo.png";

export const appConfig: AppConfig = {
  slug: "sasarjan",
  name: "SaSarjan",
  domain: "sasarjan.com",
  logo: logoImg,
  email: "info@sasarjan.com",
  auth: { google: true },
  features: {
    stories: {
      enabled: false,
      route: "/stories",
      navLabel: "Stories",
      title: "Stories",
      description: "Share progress and updates from the SaSarjan ecosystem.",
    },
    community: {
      enabled: true,
      route: "/community",
      navLabel: "Community",
      title: "Community Feed",
      description: "Connect, share, and grow with the SaSarjan community. Share your stories, ideas, and opportunities.",
      allowCrossApp: false,
      allowMultiImage: true,
      allowedPostTypes: ["story", "idea", "knowledge", "internship", "fellowship", "problem", "solution", "learning"],
      composerTitle: "Share with the SaSarjan Community",
      composerPlaceholder: "Share a story, opportunity, or insight with the ecosystem...",
    },
    circles: {
      enabled: false,
      route: "/circles",
      navLabel: "Circles",
      title: "Circles",
      description: "Organize focused groups around collective prosperity initiatives.",
    },
    chat: {
      enabled: true,
      route: "/chat",
      navLabel: "Guide",
      title: "SaSarjan Guide",
      description: "Chat with the SaSarjan guide through the shared platform chat module.",
    },
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Community", href: "/community", feature: "community" },
    { label: "About", href: "/#what-is-sasarjan" },
    { label: "Areas", href: "/#areas" },
    { label: "Ecosystem", href: "/#ecosystem" },
    { label: "Connect", href: "/contact" },
    {
      label: "Directories",
      href: "/jobs",
      children: [
        { label: "Jobs", href: "/jobs" },
        { label: "Internships", href: "/internships" },
        { label: "Fellowships", href: "/fellowships" },
        { label: "Problems", href: "/problems" },
        { label: "Solutions", href: "/solutions" },
      ],
    },
  ],
};
