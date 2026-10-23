import type { StaticImageData } from "next/image";

export interface NavLink {
  label: string;
  href: string;
}

export interface AppConfig {
  /** Short identifier for the site */
  slug: string;
  /** Display name */
  name: string;
  /** Primary domain */
  domain: string;
  /** Logo image — next/image static import or public-folder path string */
  logo: StaticImageData | string | null;
  /** Contact email */
  email: string;
  /** Navigation links */
  navLinks: NavLink[];
}
