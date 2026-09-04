import type { MetadataRoute } from "next";

import {
  getBlogSitemapRows,
  getCarSitemapRows,
  getCategorySitemapRows,
  getContentTimestamps,
} from "@/lib/queries";
import {
  DEFAULT_LOCALE,
  LOCALES,
  categoryPath,
  localizedUrl,
  samePathForAll,
  type LocalizedPaths,
  type SeoLocale,
} from "@/lib/seo";

/**
 * Çoxdilli sitemap — məlumat mənbəyi BAZADIR.
 *
 * Hər səhifə üçün 3 ayrıca URL (az / en / ru) verilir və hər birinin içində
 * `alternates.languages` bloku olur — Google-un tövsiyə etdiyi hreflang formatı.
 * x-default default dilə (az) yönəlir.
 *
 * Slug-lar dilə görə fərqlidir (`/az/cars/ultra-luks` ↔ `/en/cars/ultra-luxury`),
 * ona görə hər qeyd sadə yol yox, **yol xəritəsi** saxlayır.
 *
 * `lastModified` üçün `new Date()` İSTİFADƏ EDİLMİR: hər build-də dəyişən lastmod
 * Google-un bu sahəyə etibarını itirməsinə səbəb olur. Bunun əvəzinə hər səhifənin
 * məzmununu təşkil edən cədvəllərin real `updatedAt` dəyəri götürülür.
 *
 * `force-static` GÖTÜRÜLDÜ — admin paneldən əlavə edilən avtomobil/məqalə yeni
 * build gözləmədən sitemap-a düşür (`revalidateSite()` dərhal, `revalidate` isə
 * ehtiyat mexanizm kimi).
 */
export const revalidate = 3600;

type Entry = {
  /** Dil prefiksi OLMADAN hər dil üçün yol. */
  paths: LocalizedPaths;
  lastModified: Date;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

/** Bir qeydi 3 dilli sitemap sətrinə çevirir. */
function expand(entry: Entry): MetadataRoute.Sitemap {
  const languages: Record<string, string> = {};
  for (const locale of LOCALES) {
    languages[locale] = localizedUrl(locale, entry.paths[locale]);
  }
  languages["x-default"] = localizedUrl(DEFAULT_LOCALE, entry.paths[DEFAULT_LOCALE]);

  return LOCALES.map((locale: SeoLocale) => ({
    url: localizedUrl(locale, entry.paths[locale]),
    lastModified: entry.lastModified,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
    alternates: { languages },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [timestamps, cars, blogs, categories] = await Promise.all([
    getContentTimestamps(),
    getCarSitemapRows(),
    getBlogSitemapRows(),
    getCategorySitemapRows(),
  ]);

  const staticEntries: Entry[] = [
    {
      paths: samePathForAll("/"),
      lastModified: timestamps.site,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      paths: samePathForAll("/cars"),
      lastModified: timestamps.cars,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      paths: samePathForAll("/services"),
      lastModified: timestamps.services,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      paths: samePathForAll("/about"),
      lastModified: timestamps.companyInfo,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      paths: samePathForAll("/contact"),
      lastModified: timestamps.companyInfo,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      paths: samePathForAll("/blog"),
      lastModified: timestamps.blogs,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      /*
       * İcarə şərtləri mətni `dictionaries/*.json`-dadır (bazada deyil), ona görə
       * onun lastmod-u ən son məzmun dəyişikliyinə bağlanır — `new Date()` yox.
       */
      paths: samePathForAll("/terms"),
      lastModified: timestamps.site,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const categoryEntries: Entry[] = categories.map((category) => ({
    paths: {
      az: categoryPath("az", category.slugs.az),
      en: categoryPath("en", category.slugs.en),
      ru: categoryPath("ru", category.slugs.ru),
    },
    lastModified: timestamps.cars,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const carEntries: Entry[] = cars.map((car) => ({
    paths: {
      az: `/cars/${car.slugs.az}`,
      en: `/cars/${car.slugs.en}`,
      ru: `/cars/${car.slugs.ru}`,
    },
    lastModified: car.updatedAt,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const blogEntries: Entry[] = blogs.map((blog) => ({
    paths: {
      az: `/blog/${blog.slugs.az}`,
      en: `/blog/${blog.slugs.en}`,
      ru: `/blog/${blog.slugs.ru}`,
    },
    lastModified: blog.updatedAt,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    ...staticEntries,
    ...categoryEntries,
    ...carEntries,
    ...blogEntries,
  ].flatMap(expand);
}
