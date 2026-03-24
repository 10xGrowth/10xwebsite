import type { AppConfig } from "@platform/config";
import logoImg from "@/assets/logo.png";

export const appConfig: AppConfig = {
  slug: "sevapremi",
  name: "SevaPremi",
  domain: "sevapremi.com",
  logo: logoImg,
  email: "info@sevapremi.com",
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Circles", href: "/circles" },
    { label: "Community", href: "/community" },
    { label: "About", href: "/#about" },
  ],
};
