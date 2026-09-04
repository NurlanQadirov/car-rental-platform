import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";

import { getDictionary } from "@/get-dictionary";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import CarDetailsClient from "@/app/components/CarDetailsClient";
import JsonLd from "@/app/components/JsonLd";
import {
  getCarByRef,
  getCarSlugParams,
  getSiteContact,
  type CarView,
} from "@/lib/queries";
import {
  alternatesFor,
  categoryPath,
  copy,
  localizedPath,
  openGraphFor,
  twitterFor,
  type LocalizedPaths,
  type SeoLocale,
} from "@/lib/seo";
import {
  breadcrumbSchema,
  carProductSchema,
  graph,
  webPageSchema,
} from "@/lib/schema";

/** ISR — bax `app/[lang]/page.tsx`-dəki izah. */
export const revalidate = 3600;

interface PageProps {
  params: Promise<{
    lang: SeoLocale;
    slug: string;
  }>;
}

/** Hər dil üçün həmin dilin slug-ı ilə statik səhifə. */
export async function generateStaticParams() {
  return getCarSlugParams();
}

/** Avtomobilin hər dildəki yolu — hreflang cütləri üçün. */
function pathsFor(car: CarView): LocalizedPaths {
  return {
    az: `/cars/${car.slugs.az}`,
    en: `/cars/${car.slugs.en}`,
    ru: `/cars/${car.slugs.ru}`,
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  const c = copy(lang);
  const car = await getCarByRef(slug, lang);

  if (!car) {
    return {
      title: c.notFound.title,
      description: c.notFound.description,
      robots: { index: false, follow: false },
    };
  }

  const title = c.carTitle(car.model, car.category);
  const description = c.carDescription(car.model, String(car.price), car.category);

  return {
    title,
    description,
    alternates: alternatesFor(lang, pathsFor(car)),
    keywords: [
      car.model,
      car.brand,
      `${car.model} rent Baku`,
      `${car.brand} icarəsi Bakı`,
      ...c.keywords.slice(0, 4),
    ],
    openGraph: openGraphFor(lang, {
      title,
      description: car.description || description,
      path: `/cars/${car.slug}`,
      image: car.image,
      imageAlt: c.carImageAlt(car.model, car.category),
    }),
    twitter: twitterFor({ title, description, image: car.image }),
    other: {
      // Google Merchant / sosial paylaşım üçün açıq qiymət siqnalı
      "product:price:amount": String(car.price),
      "product:price:currency": "AZN",
    },
  };
}

export default async function CarDetailsPage({ params }: PageProps) {
  const { lang, slug } = await params;

  const car = await getCarByRef(slug, lang);
  if (!car) {
    notFound();
  }

  /*
   * Köhnə rəqəm ID-si (`/az/cars/1`) və ya başqa dilin slug-ı gəlibsə, cari dilin
   * kanonik slug ünvanına DAİMİ yönləndirmə edilir — dublikat məzmun olmasın və
   * köhnə linklər 404 verməsin.
   */
  if (car.slug !== slug) {
    permanentRedirect(localizedPath(lang, `/cars/${car.slug}`));
  }

  const [dict, contact] = await Promise.all([
    getDictionary(lang),
    getSiteContact(lang),
  ]);

  const c = copy(lang);
  const description =
    car.description || c.carDescription(car.model, String(car.price), car.category);
  const path = `/cars/${car.slug}`;

  return (
    <main className="bg-[#020202] min-h-screen">
      <JsonLd
        id="ld-car"
        data={graph(
          webPageSchema({
            locale: lang,
            path,
            name: c.carTitle(car.model, car.category),
            description,
            type: "ItemPage",
            image: car.image,
            hasBreadcrumb: true,
            dateModified: car.updatedAt,
          }),
          breadcrumbSchema(lang, [
            { name: c.breadcrumb.home, path: "/" },
            { name: c.breadcrumb.cars, path: "/cars" },
            { name: car.category, path: categoryPath(lang, car.categorySlug) },
            { name: car.model, path },
          ]),
          carProductSchema(
            lang,
            {
              id: car.id,
              slug: car.slug,
              name: car.model,
              brand: car.brand,
              category: car.category,
              price: car.price,
              image: car.image,
              specs: car.specs,
            },
            description
          )
        )}
      />

      <Navbar
        dict={dict.navbar}
        lang={lang}
        contact={contact}
        alternates={pathsFor(car)}
      />
      <CarDetailsClient
        car={car}
        dict={dict.car_details}
        lang={lang}
        contact={contact}
      />
      <Footer dict={dict.footer} lang={lang} contact={contact} />
    </main>
  );
}
