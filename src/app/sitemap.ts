import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-22");
  return [
    {
      url: "https://mygreenpath.app/",
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://mygreenpath.app/privacy/",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: "https://mygreenpath.app/about/",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: "https://mygreenpath.app/contact/",
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}
