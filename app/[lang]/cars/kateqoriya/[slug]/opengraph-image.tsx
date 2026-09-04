import { categoryOgImage } from "@/app/[lang]/cars/_category/category-og";
import { ogSize } from "@/lib/og";
import { SITE_NAME, type SeoLocale } from "@/lib/seo";

/** "kateqoriya" seqmenti üçün OG şəkli — ortaq implementasiya `_category/category-og`-dədir. */
export const size = ogSize;
export const contentType = "image/png";
export const alt = SITE_NAME;

export default async function Image({
  params,
}: {
  params: Promise<{ lang: SeoLocale; slug: string }>;
}) {
  const { lang, slug } = await params;
  return categoryOgImage(lang, slug);
}
