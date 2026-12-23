import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = String.fromCharCode(104,116,116,112,115,58,47,47,116,111,112,45,116,105,110,121,45,103,97,114,97,103,101,46,118,101,114,99,101,108,46,97,112,112);

  return [
    {
      url: base,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
