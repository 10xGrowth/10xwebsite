import type { AppConfig } from "@platform/config";
import logoImg from "@/assets/logo.png";

export const appConfig: AppConfig = {
  slug: "10xgrowth",
  name: "10xGrowth",
  domain: "10xgrowth.com",
  logo: logoImg,
  email: "info@10xgrowth.com",
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/#services" },
    { label: "Process", href: "/#process" },
    { label: "Why Us", href: "/#why-us" },
    { label: "Team", href: "/#team" },
    { label: "About Us", href: "/about" },
    { label: "Community", href: "/community" },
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
