import type { Metadata } from "next";

import { getDictionary } from "@/get-dictionary";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Features from "@/app/components/Features";
import JsonLd from "@/app/components/JsonLd";
import { breadcrumbSchema, graph, serviceListSchema, webPageSchema } from "@/lib/schema";
import { getContentTimestamps, getServices, getSiteContact } from "@/lib/queries";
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
    title: c.services.title,
    description: c.services.description,
    alternates: alternatesFor(lang, "/services"),
    openGraph: openGraphFor(lang, {
      title: c.services.title,
      description: c.services.description,
      path: "/services",
    }),
    twitter: twitterFor({
      title: c.services.title,
      description: c.services.description,
    }),
  };
}

export default async function ServicesPage({ params }: PageProps) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const c = copy(lang);

  const [contact, services, timestamps] = await Promise.all([
    getSiteContact(lang),
    getServices(lang),
    getContentTimestamps(),
  ]);

  return (
    <main className="bg-[#020202] min-h-screen">
      <JsonLd
        id="ld-services"
        data={graph(
          webPageSchema({
            locale: lang,
            path: "/services",
            name: c.services.title,
            description: c.services.description,
            type: "CollectionPage",
            hasBreadcrumb: true,
            dateModified: timestamps.services.toISOString(),
          }),
          breadcrumbSchema(lang, [
            { name: c.breadcrumb.home, path: "/" },
            { name: c.breadcrumb.services, path: "/services" },
          ]),
          serviceListSchema(
            lang,
            services.map((service) => ({
              title: service.title,
              description: service.description,
            }))
          )
        )}
      />

      <Navbar dict={dict.navbar} lang={lang} contact={contact} />
      <div className="pt-20">
         {/*
           Bu səhifənin görünən başlığı `Features` komponentindəki <h2>-dir.
           Sənəd iyerarxiyasının düzgün olması üçün ekran oxuyucular və axtarış
           sistemləri üçün görünməz <h1> əlavə edilib (`sr-only` — vizual təsiri yoxdur).
         */}
         <h1 className="sr-only">{c.services.title}</h1>
         <Features dict={dict.features} services={services} />
      </div>
      <Footer dict={dict.footer} lang={lang} contact={contact} />
    </main>
  );
}
