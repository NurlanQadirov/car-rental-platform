import type { Metadata } from "next";

import { getDictionary } from "@/get-dictionary";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import ContactClient from "@/app/components/ContactClient";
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
    title: c.contact.title,
    description: c.contact.description,
    alternates: alternatesFor(lang, "/contact"),
    openGraph: openGraphFor(lang, {
      title: c.contact.title,
      description: c.contact.description,
      path: "/contact",
    }),
    twitter: twitterFor({
      title: c.contact.title,
      description: c.contact.description,
    }),
  };
}

export default async function ContactPage({ params }: PageProps) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const c = copy(lang);
  const contact = await getSiteContact(lang);

  return (
    <main className="bg-[#020202] min-h-screen">
      <JsonLd
        id="ld-contact"
        data={graph(
          {
            ...webPageSchema({
              locale: lang,
              path: "/contact",
              name: c.contact.title,
              description: c.contact.description,
              type: "ContactPage",
              hasBreadcrumb: true,
              dateModified: contact.updatedAt,
            }),
            mainEntity: { "@id": ORGANIZATION_ID },
          },
          breadcrumbSchema(lang, [
            { name: c.breadcrumb.home, path: "/" },
            { name: c.breadcrumb.contact, path: "/contact" },
          ])
        )}
      />

      <Navbar dict={dict.navbar} lang={lang} contact={contact} />
      <ContactClient dict={dict.contact_page} lang={lang} contact={contact} />
      <Footer dict={dict.footer} lang={lang} contact={contact} />
    </main>
  );
}
