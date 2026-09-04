import { ImageResponse } from "next/og";

import { getCarsByCategory, getCategoryByRef } from "@/lib/queries";
import { SITE_NAME, copy, type SeoLocale } from "@/lib/seo";
import { ogFrame, ogSize, ogFonts } from "@/lib/og";

/**
 * Kateqoriya landing səhifəsi üçün dinamik OG şəkli — üç dil marşrutunun ortağı
 * (`kateqoriya` / `category` / `kategoriya`).
 *
 * Nişandakı avtomobil sayı və minimum tarif BAZADAN hesablanır.
 */
export async function categoryOgImage(lang: SeoLocale, slug: string) {
  const c = copy(lang);
  const category = await getCategoryByRef(slug, lang);

  if (!category) {
    return new ImageResponse(
      ogFrame({ eyebrow: SITE_NAME, title: c.notFound.title }),
      { ...ogSize, fonts: await ogFonts() }
    );
  }

  const cars = await getCarsByCategory(category.id, lang);
  const minPrice = cars.length === 0 ? 0 : Math.min(...cars.map((car) => car.price));

  return new ImageResponse(
    ogFrame({
      eyebrow: SITE_NAME,
      title: c.categoryTitle(category.name),
      subtitle: c.categoryIntro(category.name, cars.length, minPrice),
    }),
    { ...ogSize, fonts: await ogFonts() }
  );
}
