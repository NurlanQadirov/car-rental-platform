import type { MetadataRoute } from "next";

import {
  getBlogSitemapRows,
  getCarSitemapRows,
  getContentTimestamps,
} from "@/lib/queries";
import {
  DEFAULT_LOCALE,
  LOCALES,
  localizedUrl,
  type SeoLocale,
} from "@/lib/seo";

/**
 * Çoxdilli sitemap — məlumat mənbəyi BAZADIR.
 *
 * Hər səhifə üçün 3 ayrıca URL (az / en / ru) verilir və hər birinin içində
 * `alternates.languages` bloku olur — Google-un tövsiyə etdiyi hreflang formatı.
 * x-default default dilə (az) yönəlir.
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
  /** Dil prefiksi OLMADAN yol: "/", "/cars", "/blog/2" */
  path: string;
  lastModified: Date;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

/** Bir yolu 3 dilli sitemap sətrinə çevirir. */
function expand(entry: Entry): MetadataRoute.Sitemap {
  const languages: Record<string, string> = {};
  for (const locale of LOCALES) {
    languages[locale] = localizedUrl(locale, entry.path);
  }
  languages["x-default"] = localizedUrl(DEFAULT_LOCALE, entry.path);

  return LOCALES.map((locale: SeoLocale) => ({
    url: localizedUrl(locale, entry.path),
    lastModified: entry.lastModified,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
    alternates: { languages },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [timestamps, cars, blogs] = await Promise.all([
    getContentTimestamps(),
    getCarSitemapRows(),
    getBlogSitemapRows(),
  ]);

  const staticEntries: Entry[] = [
    {
      path: "/",
      lastModified: timestamps.site,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      path: "/cars",
      lastModified: timestamps.cars,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      path: "/services",
      lastModified: timestamps.services,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      path: "/about",
      lastModified: timestamps.companyInfo,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      path: "/contact",
      lastModified: timestamps.companyInfo,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      path: "/blog",
      lastModified: timestamps.blogs,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      /*
       * İcarə şərtləri mətni `dictionaries/*.json`-dadır (bazada deyil), ona görə
       * onun lastmod-u ən son məzmun dəyişikliyinə bağlanır — `new Date()` yox.
       */
      path: "/terms",
      lastModified: timestamps.site,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const carEntries: Entry[] = cars.map((car) => ({
    path: `/cars/${car.id}`,
    lastModified: car.updatedAt,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const blogEntries: Entry[] = blogs.map((blog) => ({
    path: `/blog/${blog.id}`,
    lastModified: blog.updatedAt,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...carEntries, ...blogEntries].flatMap(expand);
}
