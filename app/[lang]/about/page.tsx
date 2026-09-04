import type { Metadata } from "next";

import { getDictionary } from "@/get-dictionary";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import AboutClient from "@/app/components/AboutClient";
import JsonLd from "@/app/components/JsonLd";
import {
  ORGANIZATION_ID,
  breadcrumbSchema,
  graph,
  webPageSchema,
} from "@/lib/schema";
import { getSiteContact } from "@/lib/queries";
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
    title: c.about.title,
    description: c.about.description,
    alternates: alternatesFor(lang, "/about"),
    openGraph: openGraphFor(lang, {
      title: c.about.title,
      description: c.about.description,
      path: "/about",
      imageAlt: c.aboutImageAlt,
    }),
    twitter: twitterFor({
      title: c.about.title,
      description: c.about.description,
    }),
  };
}

export default async function AboutPage({ params }: PageProps) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const c = copy(lang);
  const contact = await getSiteContact(lang);

  return (
    <main className="bg-[#020202] min-h-screen">
      <JsonLd
        id="ld-about"
        data={graph(
          {
            ...webPageSchema({
              locale: lang,
              path: "/about",
              name: c.about.title,
              description: c.about.description,
              type: "AboutPage",
              hasBreadcrumb: true,
              dateModified: contact.updatedAt,
            }),
            mainEntity: { "@id": ORGANIZATION_ID },
          },
          breadcrumbSchema(lang, [
            { name: c.breadcrumb.home, path: "/" },
            { name: c.breadcrumb.about, path: "/about" },
          ])
        )}
      />

      <Navbar dict={dict.navbar} lang={lang} contact={contact} />
      <AboutClient dict={dict.about_page} lang={lang} stats={contact.stats} />
      <Footer dict={dict.footer} lang={lang} contact={contact} />
    </main>
  );
}
