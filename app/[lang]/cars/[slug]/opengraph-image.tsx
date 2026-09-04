import { ImageResponse } from "next/og";

import { getCarByRef } from "@/lib/queries";
import { SITE_NAME, copy, type SeoLocale } from "@/lib/seo";
import { ogFrame, ogSize, ogFonts } from "@/lib/og";

/**
 * Avtomobil səhifəsi üçün dinamik OG şəkli: model adı + kateqoriya + gündəlik tarif.
 * Sosial paylaşımda və AI cavablarında kartın CTR-i statik şəkildən yüksəkdir.
 */
export const size = ogSize;
export const contentType = "image/png";
export const alt = SITE_NAME;

export default async function Image({
  params,
}: {
  params: Promise<{ lang: SeoLocale; slug: string }>;
}) {
  const { lang, slug } = await params;
  const c = copy(lang);
  const car = await getCarByRef(slug, lang);

  if (!car) {
    return new ImageResponse(
      ogFrame({ eyebrow: SITE_NAME, title: c.notFound.title }),
      { ...ogSize, fonts: await ogFonts() }
    );
  }

  return new ImageResponse(
    ogFrame({
      eyebrow: car.category,
      title: car.model,
      subtitle: car.description,
      badge: `${car.price} ₼ / ${dayLabel(lang)}`,
    }),
    { ...ogSize, fonts: await ogFonts() }
  );
}

/** Qiymət nişanındakı "gün" sözü — lüğət server komponentindən əlçatan deyil. */
function dayLabel(lang: SeoLocale): string {
  return lang === "az" ? "gün" : lang === "ru" ? "день" : "day";
}
