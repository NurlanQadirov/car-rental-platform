import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";

import { getDictionary } from "@/get-dictionary";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import CarGrid from "@/app/components/CarGrid";
import JsonLd from "@/app/components/JsonLd";
import {
  getCarsByCategory,
  getCategories,
  getCategoryByRef,
  getSiteContact,
  type CategoryView,
} from "@/lib/queries";
import {
  breadcrumbSchema,
  carListSchema,
  graph,
  webPageSchema,
} from "@/lib/schema";
import {
  alternatesFor,
  categoryPath,
  copy,
  localizedPath,
  localizedUrl,
  openGraphFor,
  twitterFor,
  type LocalizedPaths,
  type SeoLocale,
} from "@/lib/seo";

/**
 * Kateqoriya landing səhifəsi — üç marşrutun ORTAQ implementasiyası.
 *
 * URL seqmenti hər dildə fərqlidir (`/az/cars/kateqoriya/suv`,
 * `/en/cars/category/suv`, `/ru/cars/kategoriya/vnedorozhnik`), ona görə
 * `app/[lang]/cars/{kateqoriya,category,kategoriya}/[slug]/page.tsx` faylları
 * yalnız nazik örtükdür və hamısı buranı çağırır. Beləliklə dizayn və məntiq
 * bir yerdə qalır.
 *
 * Səhifədəki bütün rəqəmlər (avtomobil sayı, minimum tarif) BAZADAN hesablanır.
 */

/** Kateqoriyanın hər dildəki yolu — hreflang cütləri üçün. */
function pathsFor(category: CategoryView): LocalizedPaths {
  return {
    az: categoryPath("az", category.slugs.az),
    en: categoryPath("en", category.slugs.en),
    ru: categoryPath("ru", category.slugs.ru),
  };
}

/** Kateqoriyadakı ən ucuz gündəlik tarif. */
function minPriceOf(prices: number[]): number {
  return prices.length === 0 ? 0 : Math.min(...prices);
}

export async function categoryMetadata(
  lang: SeoLocale,
  slug: string
): Promise<Metadata> {
  const c = copy(lang);
  const category = await getCategoryByRef(slug, lang);

  if (!category) {
    return {
      title: c.notFound.title,
      description: c.notFound.description,
      robots: { index: false, follow: false },
    };
  }

  const cars = await getCarsByCategory(category.id, lang);
  const title = c.categoryTitle(category.name);
  const description = c.categoryDescription(
    category.name,
    cars.length,
    minPriceOf(cars.map((car) => car.price))
  );

  return {
    title,
    description,
    alternates: alternatesFor(lang, pathsFor(category)),
    openGraph: openGraphFor(lang, {
      title,
      description,
      path: categoryPath(lang, category.slug),
      image: cars[0]?.image,
      imageAlt: cars[0]
        ? c.carImageAlt(cars[0].model, category.name)
        : c.heroImageAlt,
    }),
    twitter: twitterFor({ title, description, image: cars[0]?.image }),
    /*
     * Boş kateqoriya (bazada avtomobili olmayan) indekslənməsin — nazik məzmun
     * siqnalı olardı. Linklər izlənməyə davam edir.
     */
    ...(cars.length === 0 ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function CategoryLanding({
  lang,
  slug,
}: {
  lang: SeoLocale;
  slug: string;
}) {
  const category = await getCategoryByRef(slug, lang);
  if (!category) {
    notFound();
  }

  // Başqa dilin slug-ı gəlibsə cari dilin kanonik ünvanına 301.
  if (category.slug !== slug) {
    permanentRedirect(localizedPath(lang, categoryPath(lang, category.slug)));
  }

  const [dict, contact, cars, categories] = await Promise.all([
    getDictionary(lang),
    getSiteContact(lang),
    getCarsByCategory(category.id, lang),
    getCategories(lang),
  ]);

  const c = copy(lang);
  const minPrice = minPriceOf(cars.map((car) => car.price));
  const path = categoryPath(lang, category.slug);
  const title = c.categoryTitle(category.name);
  const intro = c.categoryIntro(category.name, cars.length, minPrice);

  return (
    <main className="bg-[#020202] min-h-screen">
      <JsonLd
        id="ld-category"
        data={graph(
          webPageSchema({
            locale: lang,
            path,
            name: title,
            description: c.categoryDescription(category.name, cars.length, minPrice),
            type: "CollectionPage",
            image: cars[0]?.image,
            hasBreadcrumb: true,
          }),
          breadcrumbSchema(lang, [
            { name: c.breadcrumb.home, path: "/" },
            { name: c.breadcrumb.cars, path: "/cars" },
            { name: category.name, path },
          ]),
          carListSchema(
            lang,
            cars.map((car) => ({
              slug: car.slug,
              name: car.model,
              image: car.image,
            })),
            title,
            { path, id: `${localizedUrl(lang, path)}#itemlist` }
          )
        )}
      />

      <Navbar
        dict={dict.navbar}
        lang={lang}
        contact={contact}
        alternates={pathsFor(category)}
      />

      <div className="pt-32 pb-12 container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
          {title}
        </h1>
        {/* Cavab-öndə paraqraf: rəqəmlər bazadan gəlir. */}
        <p className="text-gray-400 max-w-2xl mx-auto">{intro}</p>

        {/* Kateqoriyalar arası indekslənən daxili keçidlər */}
        <nav
          aria-label={c.aria.categoryNav}
          className="mt-12 flex flex-wrap justify-center gap-4 border-b border-white/10 pb-8"
        >
          <Link
            href={localizedPath(lang, "/cars")}
            className="text-xs md:text-sm font-bold uppercase tracking-wider px-6 py-3 rounded-full transition-all duration-300 border text-gray-500 bg-white/5 border-white/5 hover:border-white/20 hover:text-white"
          >
            {dict.cars_page.all}
          </Link>

          {categories.map((item) => {
            const isActive = item.id === category.id;
            return (
              <Link
                key={item.id}
                href={localizedPath(lang, categoryPath(lang, item.slug))}
                aria-current={isActive ? "page" : undefined}
                className={`text-xs md:text-sm font-bold uppercase tracking-wider px-6 py-3 rounded-full transition-all duration-300 border ${
                  isActive
                    ? "bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.3)] scale-105"
                    : "text-gray-500 bg-white/5 border-white/5 hover:border-white/20 hover:text-white"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      <section className="container mx-auto px-4 pb-24">
        <CarGrid cars={cars} lang={lang} dict={dict.cars_page} />

        {cars.length === 0 && (
          <p className="py-20 text-center text-xl font-medium text-gray-500">
            {dict.cars_page.not_found}
          </p>
        )}
      </section>

      <Footer dict={dict.footer} lang={lang} contact={contact} />
    </main>
  );
}
