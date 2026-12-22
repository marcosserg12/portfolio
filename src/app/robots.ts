import type { MetadataRoute } from "next";

// Gerado no build (output: "export") como /robots.txt.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://marcossergio.com.br/sitemap.xml",
  };
}
