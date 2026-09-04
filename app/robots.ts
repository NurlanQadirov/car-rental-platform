import type { MetadataRoute } from "next";

import { SITE_URL, absoluteUrl } from "@/lib/seo";

/**
 * robots.txt — admin panel və daxili yollar bağlıdır,
 * qalan hər şey açıqdır. Sitemap və host göstərilir.
 */

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const disallow = ["/admin", "/admin/", "/api/", "/_next/"];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow,
      },
      // Şəkil axtarışı üçün yükləmə qovluğu açıq qalsın.
      {
        userAgent: "Googlebot-Image",
        allow: ["/", "/uploads/"],
        disallow: ["/admin"],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: SITE_URL,
  };
}
