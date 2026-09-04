import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getDictionary } from "@/get-dictionary";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import CarDetailsClient from "@/app/components/CarDetailsClient";
import JsonLd from "@/app/components/JsonLd";
import { getCar, getCarIds, getSiteContact } from "@/lib/queries";
import {
  LOCALES,
  alternatesFor,
  copy,
  openGraphFor,
  twitterFor,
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
    id: string;
  }>;
}

/**
 * Bazadakı BÜTÜN avtomobilləri 3 dildə build zamanı hazırla.
 *
 * `dynamicParams` (default `true`) sayəsində build-dən SONRA admin paneldən
 * əlavə edilən avtomobil də ilk sorğuda render olunur və keşlənir.
 */
export async function generateStaticParams() {
  const ids = await getCarIds();
  return LOCALES.flatMap((lang) => ids.map((id) => ({ lang, id: String(id) })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, id } = await params;
  const c = copy(lang);
  const car = await getCar(Number(id), lang);

  if (!car) {
    return {
      title: c.notFound.title,
      description: c.notFound.description,
      robots: { index: false, follow: false },
    };
  }

  const title = c.carTitle(car.model, car.category);
  const description = c.carDescription(car.model, String(car.price), car.category);
  const path = `/cars/${car.id}`;

  return {
    title,
    description,
    alternates: alternatesFor(lang, path),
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
      path,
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
  const { lang, id } = await params;

  const car = await getCar(Number(id), lang);
  if (!car) {
    notFound();
  }

  const [dict, contact] = await Promise.all([
    getDictionary(lang),
    getSiteContact(lang),
  ]);
  const c = copy(lang);
  const description =
    car.description || c.carDescription(car.model, String(car.price), car.category);
  const path = `/cars/${car.id}`;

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
            { name: car.model, path },
          ]),
          carProductSchema(
            lang,
            {
              id: car.id,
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

      <Navbar dict={dict.navbar} lang={lang} contact={contact} />
      <CarDetailsClient car={car} dict={dict.car_details} lang={lang} />
      <Footer dict={dict.footer} lang={lang} contact={contact} />
    </main>
  );
}
