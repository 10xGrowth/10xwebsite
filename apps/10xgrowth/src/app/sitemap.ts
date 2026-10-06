import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://10xgrowth.com";
  const lastModified = new Date();

  return [
    { url: baseUrl, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/about`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/David-Wittenberg`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/david-offerings`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${baseUrl}/David-Innovation-Strategy-Leadership`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    { url: `${baseUrl}/Happy-Ajay`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/ajay-offerings`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${baseUrl}/Happy-Ajay-Growth-Systems`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    { url: `${baseUrl}/Karan-Grover`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/karan-offerings`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${baseUrl}/Karan-Zoho-Whatsapp`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    { url: `${baseUrl}/e31-czar-secure-ai-appliance`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${baseUrl}/services/growth-operating-system`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/services/growth-studio`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/services/instagram-brand-story`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/services/performance-marketing`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/services/whatsapp-growth-engine`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/services/zoho-business-operating-system`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
