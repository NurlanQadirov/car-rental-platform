import type { MetadataRoute } from "next";

import { DEFAULT_LOCALE, SITE_LEGAL_NAME, SITE_NAME, copy } from "@/lib/seo";

/**
 * Web App Manifest (`/manifest.webmanifest`).
 *
 * Brend/PWA siqnalı: brauzer "ana ekrana əlavə et" etdikdə ad, ikon və rənglər
 * buradan götürülür; Google isə bunu saytın brend bütövlüyü siqnalı kimi oxuyur.
 *
 * DİL: manifest bütün sayt üçün TƏKDİR (hər dil üçün ayrıca manifest standartda
 * yoxdur), ona görə default dil (az) götürülür və `start_url` da həmin dilə
 * yönəlir — kök "/" middleware tərəfindən onsuz da "/az"-a yönləndirilir, artıq
 * bir addım olmasın deyə birbaşa "/az" yazılır.
 *
 * `theme_color` saytın fonu ilə eynidir (`#020202`) — `viewport.themeColor`
 * dəyəri ilə sinxron saxlanılmalıdır (`app/[lang]/layout.tsx`).
 */
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  const c = copy(DEFAULT_LOCALE);

  return {
    id: `/${DEFAULT_LOCALE}`,
    name: SITE_LEGAL_NAME,
    short_name: SITE_NAME,
    description: c.siteDescription,
    lang: DEFAULT_LOCALE,
    dir: "ltr",
    start_url: `/${DEFAULT_LOCALE}`,
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#020202",
    theme_color: "#020202",
    categories: ["travel", "business"],
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        /*
         * `maskable`: Android ikonu öz formasına (dairə, kvadrat...) kəsir.
         * Nişanın kənarlarında boşluq olduğu üçün kəsilmə mərkəzi formaya
         * toxunmur.
         */
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
