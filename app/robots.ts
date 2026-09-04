import type { MetadataRoute } from "next";

import { SITE_URL, absoluteUrl } from "@/lib/seo";

/**
 * robots.txt.
 *
 * Bağlı: admin paneli, API və Next-in daxili yolları.
 * Açıq: qalan hər şey, o cümlədən `/uploads/` (admin paneldən yüklənən
 * avtomobil/məqalə şəkilləri — Google Şəkillər üçün indekslənməlidir).
 *
 * FİLTR PARAMETRLİ ÜNVANLAR NİYƏ `Disallow` EDİLMİR?
 * `/az/cars?brand=BMW` kimi ünvanlar `noindex, follow` başlığı ilə cavab verir
 * (`middleware.ts`). robots.txt-də onları bağlasaydıq, crawler səhifəni heç
 * çəkməzdi və həmin `noindex` başlığını GÖRMƏZDİ — Google belə URL-ləri
 * məzmunsuz şəkildə yenə də indeksə sala bilər ("bu səhifə haqqında məlumat
 * yoxdur" nəticələri). İki mexanizmdən yalnız biri seçilməlidir; burada
 * `noindex` seçilib, çünki `follow` sayəsində avtomobil linkləri izlənməkdə
 * davam edir.
 *
 * AI crawler qaydaları FAZA 5-də əlavə olunur.
 */

export const dynamic = "force-static";

/** Heç bir bot üçün açıq olmayan yollar. */
const DISALLOW = ["/admin", "/admin/", "/api/", "/_next/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/uploads/"],
        disallow: DISALLOW,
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
