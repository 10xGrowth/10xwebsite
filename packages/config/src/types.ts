import type { StaticImageData } from "next/image";

export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

export interface AppConfig {
  /** Matches the `slug` column in the `apps` DB table */
  slug: string;
  /** Display name */
  name: string;
  /** Primary domain */
  domain: string;
  /** Logo image (next/image static import) */
  logo: StaticImageData | null;
  /** Contact email */
  email: string;
  /** Navigation links */
  navLinks: NavLink[];
}
