import { ImageResponse } from "next/og";

import { SITE_NAME, copy, type SeoLocale } from "@/lib/seo";
import { ogFrame, ogSize, ogFonts } from "@/lib/og";

/**
 * Ana səhifə üçün dinamik OpenGraph şəkli.
 *
 * Statik `/og-image.jpg` fallback olaraq qalır (`lib/seo.ts` → `OG_IMAGE`);
 * bu marşrut ondan üstün tutulur, çünki dilə uyğun mətn daşıyır.
 */
export const size = ogSize;
export const contentType = "image/png";
export const alt = SITE_NAME;

export default async function Image({
  params,
}: {
  params: Promise<{ lang: SeoLocale }>;
}) {
  const { lang } = await params;
  const c = copy(lang);

  return new ImageResponse(
    ogFrame({
      eyebrow: SITE_NAME,
      title: c.home.title,
      subtitle: c.cars.description,
    }),
    { ...ogSize, fonts: await ogFonts() }
  );
}
