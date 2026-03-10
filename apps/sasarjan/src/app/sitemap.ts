import type { MetadataRoute } from "next";
import { initiatives } from "@/data/initiativesData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://sasarjan.com";

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/how-it-works`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const initiativePages: MetadataRoute.Sitemap = initiatives.map(
    (initiative) => ({
      url: `${baseUrl}/initiatives/${initiative.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })
  );

  return [...staticPages, ...initiativePages];
}
