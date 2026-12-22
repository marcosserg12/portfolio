import type { MetadataRoute } from "next";

// Gerado no build (output: "export") como /sitemap.xml. O portfólio é uma página só.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://marcossergio.com.br/", lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
