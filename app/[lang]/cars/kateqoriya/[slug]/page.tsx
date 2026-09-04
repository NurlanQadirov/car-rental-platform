import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";

import CategoryLanding, {
  categoryMetadata,
} from "@/app/[lang]/cars/_category/CategoryLanding";
import { getCategorySlugParams, getCategoryByRef } from "@/lib/queries";
import { categoryPath, localizedPath, type SeoLocale } from "@/lib/seo";

/**
 * "kateqoriya" seqmenti — Azərbaycan dili üçün kanonik kateqoriya ünvanı.
 *
 * URL seqmenti hər dildə fərqlidir, ona görə üç ayrı marşrut faylı var; hamısı
 * `_category/CategoryLanding.tsx` ortaq implementasiyasını çağırır.
 * Başqa dilin ünvanı bu seqmentə düşərsə (`/en/cars/kateqoriya/...`) düzgün
 * dil seqmentinə 301 verilir — dublikat məzmun yaranmasın.
 */
const SEGMENT_LOCALE: SeoLocale = "az";

export const revalidate = 3600;

interface PageProps {
  params: Promise<{ lang: SeoLocale; slug: string }>;
}

/** Yalnız bu seqmentə aid dilin slug-ları statik generasiya olunur. */
export async function generateStaticParams() {
  const params = await getCategorySlugParams();
  return params
    .filter((item) => item.lang === SEGMENT_LOCALE)
    .map((item) => ({ lang: item.lang, slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  if (lang !== SEGMENT_LOCALE) {
    return { robots: { index: false, follow: true } };
  }
  return categoryMetadata(lang, slug);
}

export default async function Page({ params }: PageProps) {
  const { lang, slug } = await params;

  /*
   * Dil seqmentə uyğun deyilsə (məs. /en/cars/kateqoriya/suv), həmin dilin öz
   * seqmentinə yönləndirilir: /en/cars/{CATEGORY_SEGMENT.en}/suv
   */
  if (lang !== SEGMENT_LOCALE) {
    const category = await getCategoryByRef(slug, lang);
    permanentRedirect(
      category
        ? localizedPath(lang, categoryPath(lang, category.slug))
        : localizedPath(lang, "/cars")
    );
  }

  return <CategoryLanding lang={lang} slug={slug} />;
}
