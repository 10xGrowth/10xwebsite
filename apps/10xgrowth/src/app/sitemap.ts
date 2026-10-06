import type { MetadataRoute } from "next";

type Entry = [path: string, changeFrequency: "weekly" | "monthly" | "yearly", priority: number];

// Every public, indexable page. Auth, dashboard and profile routes are
// intentionally left out (they're noindex / disallowed in robots.ts), as is
// /our-vision, and redirect-only routes like
// /services/continuous-innovation-framework. Add new pages here when you
// create them.
const pages: Entry[] = [
  ["", "weekly", 1],
  ["/about", "monthly", 0.8],

  // People
  ["/David-Wittenberg", "monthly", 0.8],
  ["/david-offerings", "monthly", 0.8],
  ["/David-Innovation-Strategy-Leadership", "monthly", 0.8],
  ["/David-Workshop", "monthly", 0.8],
  ["/Happy-Ajay", "monthly", 0.8],
  ["/ajay-offerings", "monthly", 0.8],
  ["/Happy-Ajay-Growth-Systems", "monthly", 0.8],
  ["/Karan-Grover", "monthly", 0.8],
  ["/karan-offerings", "monthly", 0.8],
  ["/Karan-Zoho-Whatsapp", "monthly", 0.8],

  // Partners
  ["/e31-czar-secure-ai-appliance", "monthly", 0.8],

  // Services & verticals
  ["/services/growth-operating-system", "monthly", 0.7],
  ["/services/growth-studio", "monthly", 0.7],
  ["/services/instagram-brand-story", "monthly", 0.7],
  ["/services/performance-marketing", "monthly", 0.7],
  ["/services/whatsapp-growth-engine", "monthly", 0.7],
  ["/services/zoho-business-operating-system", "monthly", 0.7],
  ["/vertical/Higher-Education", "monthly", 0.7],

  // Community directories
  ["/community", "weekly", 0.6],
  ["/jobs", "weekly", 0.6],
  ["/problems", "weekly", 0.6],
  ["/solutions", "weekly", 0.6],

  // Legal
  ["/privacy", "yearly", 0.3],
  ["/terms", "yearly", 0.3],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://10xgrowth.com";
  const lastModified = new Date();

  return pages.map(([path, changeFrequency, priority]) => ({
    url: `${baseUrl}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
