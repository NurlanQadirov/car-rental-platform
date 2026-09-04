import type { Metadata } from "next";

import { getDictionary } from "@/get-dictionary";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import CarsClient from "@/app/components/CarsClient";
import JsonLd from "@/app/components/JsonLd";
import {
  getCars,
  getCategories,
  getContentTimestamps,
  getSiteContact,
} from "@/lib/queries";
import { breadcrumbSchema, carListSchema, graph, webPageSchema } from "@/lib/schema";
import {
  alternatesFor,
  copy,
  openGraphFor,
  twitterFor,
  type SeoLocale,
} from "@/lib/seo";

/** ISR — bax `app/[lang]/page.tsx`-dəki izah. */
export const revalidate = 3600;

interface PageProps {
  params: Promise<{ lang: SeoLocale }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const c = copy(lang);

  return {
    title: c.cars.title,
    description: c.cars.description,
    alternates: alternatesFor(lang, "/cars"),
    openGraph: openGraphFor(lang, {
      title: c.cars.title,
      description: c.cars.description,
      path: "/cars",
    }),
    twitter: twitterFor({ title: c.cars.title, description: c.cars.description }),
  };
}

export default async function CarsPage({ params }: PageProps) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const c = copy(lang);

  const [contact, cars, categories, timestamps] = await Promise.all([
    getSiteContact(lang),
    getCars(lang),
    getCategories(lang),
    getContentTimestamps(),
  ]);

  return (
    <main className="bg-[#020202] min-h-screen">
      <JsonLd
        id="ld-cars"
        data={graph(
          webPageSchema({
            locale: lang,
            path: "/cars",
            name: c.cars.title,
            description: c.cars.description,
            type: "CollectionPage",
            hasBreadcrumb: true,
            dateModified: timestamps.cars.toISOString(),
          }),
          breadcrumbSchema(lang, [
            { name: c.breadcrumb.home, path: "/" },
            { name: c.breadcrumb.cars, path: "/cars" },
          ]),
          carListSchema(
            lang,
            cars.map((car) => ({ slug: car.slug, name: car.model, image: car.image })),
            c.cars.title
          )
        )}
      />

      <Navbar dict={dict.navbar} lang={lang} contact={contact} />
      <CarsClient
        dict={dict.cars_page}
        lang={lang}
        cars={cars}
        categories={categories}
      />
      <Footer dict={dict.footer} lang={lang} contact={contact} />
    </main>
  );
}
