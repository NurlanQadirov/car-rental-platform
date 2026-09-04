import type { Metadata } from "next";

import { getDictionary } from "@/get-dictionary";
import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import HowItWorks from "@/app/components/HowItWorks";
import SearchFilter from "@/app/components/SearchFilter";
import PopularCars from "@/app/components/PopularCars";
import VideoBanner from "@/app/components/VideoBanner";
import Features from "@/app/components/Features";
import BlogPreview from "@/app/components/BlogPreview";
import Faq from "@/app/components/Faq";
import Footer from "@/app/components/Footer";
import JsonLd from "@/app/components/JsonLd";
import {
  getBlogs,
  getBrands,
  getCars,
  getCategories,
  getContentTimestamps,
  getFaqs,
  getServices,
  getSiteContact,
} from "@/lib/queries";
import {
  carListSchema,
  faqSchema,
  graph,
  serviceListSchema,
  webPageSchema,
} from "@/lib/schema";
import {
  SITE_NAME,
  alternatesFor,
  copy,
  openGraphFor,
  twitterFor,
  type SeoLocale,
} from "@/lib/seo";

/**
 * ISR: səhifə statik generasiya olunur, saatda bir dəfə fonda yenilənir.
 * Admin paneldə dəyişiklik olduqda `revalidateSite()` dərhal yeniləyir —
 * bu interval yalnız ehtiyat mexanizmdir.
 */
export const revalidate = 3600;

interface HomeProps {
  params: Promise<{
    lang: SeoLocale;
  }>;
}

export async function generateMetadata({ params }: HomeProps): Promise<Metadata> {
  const { lang } = await params;
  const c = copy(lang);
  const title = `${SITE_NAME} — ${c.home.title}`;

  return {
    title,
    description: c.home.description,
    alternates: alternatesFor(lang, "/"),
    openGraph: openGraphFor(lang, {
      title,
      description: c.home.description,
      path: "/",
      // `null` = dinamik `opengraph-image.tsx` kartı işlədilir.
      image: null,
    }),
    twitter: twitterFor({
      title,
      description: c.home.description,
      image: null,
    }),
  };
}

export default async function Home({ params }: HomeProps) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const c = copy(lang);

  /*
   * Bütün məzmun bazadan gəlir — səhifədəki mətn və JSON-LD sxemi eyni mənbədən
   * qidalanır, admin paneldəki dəyişiklik hər ikisinə eyni anda düşür.
   */
  const [contact, featuredCars, categories, brands, services, faqs, blogs, timestamps] =
    await Promise.all([
      getSiteContact(lang),
      getCars(lang, { featuredOnly: true }),
      getCategories(lang),
      getBrands(),
      getServices(lang),
      getFaqs(lang),
      getBlogs(lang, { limit: 3 }),
      getContentTimestamps(),
    ]);

  return (
    <main className="bg-[#020202] min-h-screen flex flex-col">
      <JsonLd
        id="ld-home"
        data={graph(
          webPageSchema({
            locale: lang,
            path: "/",
            name: `${SITE_NAME} — ${c.home.title}`,
            description: c.home.description,
            dateModified: timestamps.site.toISOString(),
          }),
          carListSchema(
            lang,
            featuredCars.map((car) => ({
              slug: car.slug,
              name: car.model,
              image: car.image,
            })),
            c.cars.title
          ),
          serviceListSchema(
            lang,
            services.map((service) => ({
              title: service.title,
              description: service.description,
            }))
          ),
          faqSchema(lang, faqs, "/")
        )}
      />

      <Navbar dict={dict.navbar} lang={lang} contact={contact} />
      <Hero dict={dict.hero} lang={lang} />
      <HowItWorks dict={dict.how_it_works} />
      <SearchFilter
        dict={dict.search}
        lang={lang}
        brands={brands}
        categories={categories}
      />
      <PopularCars dict={dict.popular_cars} lang={lang} cars={featuredCars} />
      <VideoBanner dict={dict.video_banner} lang={lang} />
      <Features dict={dict.features} services={services} />
      <BlogPreview dict={dict.blog} lang={lang} blogs={blogs} />
      <Faq dict={dict.faq} lang={lang} items={faqs} />
      <Footer dict={dict.footer} lang={lang} contact={contact} />
    </main>
  );
}
