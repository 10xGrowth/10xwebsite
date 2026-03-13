import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/login", "/signup", "/dashboard", "/profile", "/our-vision"],
    },
    sitemap: "https://10xgrowth.com/sitemap.xml",
  };
}
