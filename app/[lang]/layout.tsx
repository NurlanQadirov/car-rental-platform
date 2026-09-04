import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { notFound } from "next/navigation";

import "@/app/globals.css";
import SmoothScroll from "@/app/components/SmoothScroll";
import JsonLd from "@/app/components/JsonLd";
import { graph, organizationSchema, websiteSchema } from "@/lib/schema";
import { getSiteContact } from "@/lib/queries";
import {
  HTML_LANG,
  LOCALES,
  OG_IMAGE,
  OG_LOCALE,
  SITE_NAME,
  SITE_URL,
  copy,
  type SeoLocale,
} from "@/lib/seo";

/**
 * Saytın KÖK layoutu (`<html>` / `<body>` burada yaradılır).
 *
 * `<html lang>` atributu URL-dəki dil seqmentindən gəlir — beləliklə /en və /ru
 * səhifələri artıq "az" kimi elan olunmur. /admin bölməsinin öz kök layoutu var
 * (`app/admin/layout.tsx`).
 */

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

/** Üç dilin hamısını build zamanı statik generasiya et. */
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#020202",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: SeoLocale }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const c = copy(lang);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${SITE_NAME} — ${c.home.title}`,
      template: c.titleTemplate,
    },
    description: c.siteDescription,
    keywords: c.keywords,
    applicationName: SITE_NAME,
    generator: "Next.js",
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: "Car Rental",
    referrer: "origin-when-cross-origin",
    formatDetection: { telephone: true, address: true, email: true },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: OG_LOCALE[lang],
      alternateLocale: LOCALES.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
      title: `${SITE_NAME} — ${c.home.title}`,
      description: c.siteDescription,
      images: [
        {
          url: OG_IMAGE.url,
          width: OG_IMAGE.width,
          height: OG_IMAGE.height,
          type: OG_IMAGE.type,
          alt: c.heroImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${SITE_NAME} — ${c.home.title}`,
      description: c.siteDescription,
      images: [OG_IMAGE.url],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function LangLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;

  // Naməlum dil seqmenti (məs. /de) 404 qaytarsın — soft-404 indekslənməsin.
  if (!(LOCALES as readonly string[]).includes(lang)) {
    notFound();
  }

  const locale = lang as SeoLocale;

  /*
   * Əlaqə məlumatı bazadan (admin panel) gəlir — telefon/e-poçt/ünvan dəyişdikdə
   * `LocalBusiness` struktur datası da avtomatik yenilənir.
   */
  const contact = await getSiteContact(locale);

  return (
    <html lang={HTML_LANG[locale]}>
      <body className={inter.className}>
        {/* React bu linkləri avtomatik <head>-ə qaldırır — LCP üçün erkən qoşulma */}
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://www.pngmart.com" />
        <JsonLd
          id="ld-site"
          data={graph(
            organizationSchema(locale, {
              phoneE164: contact.phoneE164,
              whatsapp: contact.whatsapp,
              email: contact.email,
              address: contact.address,
              sameAs: contact.sameAs,
            }),
            websiteSchema(locale)
          )}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
