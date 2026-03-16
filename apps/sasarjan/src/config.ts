import type { AppConfig } from "@platform/config";
import logoImg from "@/assets/logo.png";

export const appConfig: AppConfig = {
  slug: "sasarjan",
  name: "SaSarjan",
  domain: "sasarjan.com",
  logo: logoImg,
  email: "info@sasarjan.com",
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Community", href: "/community" },
    { label: "About", href: "/#what-is-sasarjan" },
    { label: "Areas", href: "/#areas" },
    { label: "Ecosystem", href: "/#ecosystem" },
    { label: "Connect", href: "/contact" },
  ],
};
