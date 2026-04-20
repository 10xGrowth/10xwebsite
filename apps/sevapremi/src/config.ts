import type { AppConfig } from "@platform/config";

export const appConfig: AppConfig = {
  slug: "sevapremi",
  name: "SevaPremi",
  domain: "sevapremi.com",
  logo: "/sevapremi-logo.jpg",
  email: "info@sevapremi.com",
  auth: { google: true },
  features: {
    stories: {
      enabled: false,
      route: "/stories",
      navLabel: "Stories",
      title: "Stories",
      description: "Share quick updates from the field and highlight real-world impact.",
    },
    community: {
      enabled: true,
      route: "/community",
      navLabel: "Community",
      title: "Community Feed",
      description: "Connect with changemakers, share your stories, ideas, and opportunities with the SevaPremi community.",
      allowCrossApp: false,
      allowMultiImage: true,
      allowedPostTypes: ["story", "idea", "event", "problem", "solution", "circle_update", "learning"],
      composerTitle: "Share with the SevaPremi Community",
      composerPlaceholder: "Share a field update, opportunity, or cause you care about...",
    },
    circles: {
      enabled: true,
      route: "/circles",
      navLabel: "Circles",
      title: "Discover Circles",
      description: "Find active Circles in your community and join the action.",
      allowedCategories: ["environment", "education", "health", "sanitation", "womens_empowerment", "rural_development"],
    },
    chat: {
      enabled: false,
      route: "/chat",
      navLabel: "Guide",
      title: "SevaPremi Guide",
      description: "Chat with the SevaPremi guide.",
    },
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Causes", href: "/causes" },
    { label: "Circles", href: "/circles", feature: "circles" },
    { label: "Community", href: "/community", feature: "community" },
    { label: "Changemakers", href: "/changemakers" },
    { label: "About", href: "/#about" },
  ],
};
