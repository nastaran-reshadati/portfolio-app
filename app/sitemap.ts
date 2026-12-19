import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "http://localhost:3000",
      lastModified: new Date("2026-12-19"),
    },
    {
      url: "http://localhost:3000/cv",
      lastModified: new Date("2026-12-19"),
    },
  ];
}
