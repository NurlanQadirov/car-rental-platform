/**
 * JSON-LD (schema.org) qurucuları.
 *
 * Bütün funksiyalar sadə obyekt qaytarır — render `<JsonLd />` komponenti ilə edilir.
 * Vizual heç bir təsiri yoxdur: `<script type="application/ld+json">` teqi çap olunur.
 */

import {
  ADDRESS,
  AREA_SERVED,
  CONTACT,
  OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  SOCIAL_PROFILES,
  absoluteUrl,
  copy,
  localizedUrl,
  stripHtml,
  truncate,
  type SeoLocale,
} from "@/lib/seo";

/* --------------------------------- ID-lər ---------------------------------- */

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const PLACE_ID = `${SITE_URL}/#place`;

type Json = Record<string, unknown>;

/* ------------------------------ Əsas obyektlər ------------------------------ */

/** Ünvan — LocalBusiness / Place üçün. */
function postalAddress(locale: SeoLocale, street?: string): Json {
  const a = ADDRESS[locale];
  return {
    "@type": "PostalAddress",
    streetAddress: street || a.street,
    addressLocality: a.locality,
    addressRegion: a.region,
    postalCode: a.postalCode,
    addressCountry: a.country,
  };
}

function geoCoordinates(): Json {
  return {
    "@type": "GeoCoordinates",
    latitude: CONTACT.geo.latitude,
    longitude: CONTACT.geo.longitude,
  };
}

/**
 * Bazadan (admin panel) gələn əlaqə məlumatı — `organizationSchema()` üçün.
 * Verilməsə `lib/seo.ts`-dəki statik dəyərlər istifadə olunur.
 */
export type SchemaContact = {
  phoneE164: string;
  whatsapp: string;
  email: string;
  address: string;
  /** Yalnız KONKRET sosial profil linkləri (kök ünvanlar süzülmüş olmalıdır). */
  sameAs: string[];
};

/**
 * Əsas GEO-SEO obyekti: `AutoRental` (LocalBusiness alt tipi) —
 * Bakı, Port Baku Towers ünvanı ilə.
 *
 * `contact` verilirsə (server komponentindən, bazadan) telefon/e-poçt/ünvan və
 * `sameAs` həmin mənbədən götürülür — beləliklə admin paneldəki dəyişiklik
 * struktur dataya da düşür.
 */
export function organizationSchema(
  locale: SeoLocale,
  contact?: SchemaContact
): Json {
  const c = copy(locale);
  const a = ADDRESS[locale];

  const telephone = contact?.phoneE164 || CONTACT.phoneE164;
  const email = contact?.email || CONTACT.email;
  const whatsapp = contact?.whatsapp || CONTACT.whatsapp;
  const street = contact?.address || a.street;
  const sameAs = contact?.sameAs?.length ? contact.sameAs : SOCIAL_PROFILES;

  return {
    "@type": ["AutoRental", "LocalBusiness", "Organization"],
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    alternateName: "Rent Car Baku",
    legalName: SITE_NAME,
    description: c.businessDescription,
    url: localizedUrl(locale, "/"),
    telephone,
    email,
    image: absoluteUrl(OG_IMAGE.url),
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/#logo`,
      url: absoluteUrl(OG_IMAGE.url),
      contentUrl: absoluteUrl(OG_IMAGE.url),
      width: OG_IMAGE.width,
      height: OG_IMAGE.height,
      caption: SITE_NAME,
    },
    address: postalAddress(locale, street),
    geo: geoCoordinates(),
    hasMap: `https://www.google.com/maps/search/?api=1&query=${CONTACT.geo.latitude},${CONTACT.geo.longitude}`,
    areaServed: AREA_SERVED[locale].map((name) => ({
      "@type": "Place",
      name,
    })),
    priceRange: CONTACT.priceRange,
    currenciesAccepted: "AZN",
    paymentAccepted: "Cash, Credit Card",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: CONTACT.openingHours.opens,
        closes: CONTACT.openingHours.closes,
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone,
        email,
        areaServed: a.country,
        availableLanguage: ["az", "en", "ru"],
      },
      {
        "@type": "ContactPoint",
        contactType: "reservations",
        telephone,
        url: `https://wa.me/${whatsapp}`,
        availableLanguage: ["az", "en", "ru"],
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: c.breadcrumb.services,
      itemListElement: c.serviceCatalog.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service,
          areaServed: { "@type": "City", name: a.locality },
          provider: { "@id": ORGANIZATION_ID },
        },
      })),
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

/** Sayt obyekti — daxili axtarış hərəkəti ilə. */
export function websiteSchema(locale: SeoLocale): Json {
  const c = copy(locale);

  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: localizedUrl(locale, "/"),
    name: SITE_NAME,
    description: c.siteDescription,
    inLanguage: locale,
    publisher: { "@id": ORGANIZATION_ID },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${localizedUrl(locale, "/cars")}?brand={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

/* --------------------------------- Səhifələr -------------------------------- */

export type BreadcrumbItem = { name: string; path: string };

/** BreadcrumbList — `path` dil prefiksi olmadan verilir ("/cars"). */
export function breadcrumbSchema(
  locale: SeoLocale,
  items: BreadcrumbItem[]
): Json {
  return {
    "@type": "BreadcrumbList",
    "@id": `${localizedUrl(locale, items[items.length - 1]?.path ?? "/")}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: localizedUrl(locale, item.path),
    })),
  };
}

type WebPageOptions = {
  locale: SeoLocale;
  path: string;
  name: string;
  description: string;
  /** WebPage, CollectionPage, ContactPage, AboutPage, ItemPage... */
  type?: string;
  image?: string;
  /** Səhifədə `breadcrumbSchema()` da varsa true — WebPage ona istinad edir. */
  hasBreadcrumb?: boolean;
  datePublished?: string;
  dateModified?: string;
};

export function webPageSchema({
  locale,
  path,
  name,
  description,
  type = "WebPage",
  image,
  hasBreadcrumb,
  datePublished,
  dateModified,
}: WebPageOptions): Json {
  const url = localizedUrl(locale, path);

  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: locale,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: image ?? absoluteUrl(OG_IMAGE.url),
    },
    ...(hasBreadcrumb ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
  };
}

/* ------------------------------- Avtomobillər ------------------------------- */

export type SchemaCar = {
  id: number;
  /** URL slug-ı (cari dil) — `sku` üçün `id`, ünvan üçün bu işlədilir. */
  slug: string;
  name: string;
  brand: string;
  category: string;
  /** Gündəlik tarif — bazadakı `pricePerDay` (rəqəm, AZN). */
  price: number;
  image: string;
  description?: string;
  specs: {
    speed: string;
    fuel: string;
    engine: string;
    year: string;
    power: string;
    seats: string;
  };
};

/** "240 km/h" -> 240 ; "585 at" -> 585. Yalnız mətn sahələri üçün. */
function numeric(value: string): number | undefined {
  const match = value.match(/[\d.]+/);
  return match ? Number(match[0]) : undefined;
}

/**
 * Avtomobil detal səhifəsi üçün `Product` + `Car` sxemi.
 * Qiymət gündəlik icarə tarifi kimi (UnitPriceSpecification / unitCode DAY) verilir.
 */
export function carProductSchema(
  locale: SeoLocale,
  car: SchemaCar,
  description: string
): Json {
  const url = localizedUrl(locale, `/cars/${car.slug}`);
  const price = car.price;
  const topSpeed = numeric(car.specs.speed);
  const horsePower = numeric(car.specs.power);
  const seats = numeric(car.specs.seats);

  // Qiymət etibarlılığı — cari ilin sonu.
  const priceValidUntil = `${new Date().getFullYear() + 1}-12-31`;

  return {
    "@type": ["Product", "Car"],
    "@id": `${url}#product`,
    name: car.name,
    description,
    url,
    image: [car.image],
    sku: `RCB-CAR-${car.id}`,
    productID: `rcb-car-${car.id}`,
    category: car.category,
    brand: { "@type": "Brand", name: car.brand },
    manufacturer: { "@type": "Organization", name: car.brand },
    model: car.name,
    vehicleModelDate: car.specs.year,
    vehicleConfiguration: car.category,
    fuelType: car.specs.fuel,
    seatingCapacity: seats,
    vehicleEngine: {
      "@type": "EngineSpecification",
      name: car.specs.engine,
      ...(horsePower
        ? {
            enginePower: {
              "@type": "QuantitativeValue",
              value: horsePower,
              unitCode: "N12", // horsepower
            },
          }
        : {}),
    },
    ...(topSpeed
      ? {
          speed: {
            "@type": "QuantitativeValue",
            maxValue: topSpeed,
            unitCode: "KMH",
          },
        }
      : {}),
    additionalProperty: [
      { name: "Engine", value: car.specs.engine },
      { name: "Power", value: car.specs.power },
      { name: "Max speed", value: car.specs.speed },
      { name: "Fuel", value: car.specs.fuel },
      { name: "Seats", value: car.specs.seats },
      { name: "Year", value: car.specs.year },
    ]
      .filter((p) => p.value)
      .map((p) => ({
        "@type": "PropertyValue",
        name: p.name,
        value: p.value,
      })),
    offers: {
      "@type": "Offer",
      "@id": `${url}#offer`,
      url,
      price,
      priceCurrency: "AZN",
      priceValidUntil,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/UsedCondition",
      businessFunction: "http://purl.org/goodrelations/v1#LeaseOut",
      seller: { "@id": ORGANIZATION_ID },
      areaServed: AREA_SERVED[locale].map((name) => ({
        "@type": "Place",
        name,
      })),
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price,
        priceCurrency: "AZN",
        unitCode: "DAY",
        referenceQuantity: {
          "@type": "QuantitativeValue",
          value: 1,
          unitCode: "DAY",
        },
      },
      availableDeliveryMethod: "http://purl.org/goodrelations/v1#DeliveryModePickUp",
    },
  };
}

/** Kataloq səhifəsi üçün avtomobil siyahısı. */
export function carListSchema(
  locale: SeoLocale,
  cars: Pick<SchemaCar, "slug" | "name" | "image">[],
  listName: string,
  options?: { path?: string; id?: string }
): Json {
  const listPath = options?.path ?? "/cars";

  return {
    "@type": "ItemList",
    "@id": options?.id ?? `${localizedUrl(locale, listPath)}#itemlist`,
    name: listName,
    numberOfItems: cars.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: cars.map((car, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: car.name,
      url: localizedUrl(locale, `/cars/${car.slug}`),
      image: car.image,
    })),
  };
}

/* ----------------------------------- Bloq ----------------------------------- */

export type SchemaBlog = {
  id: number;
  slug: string;
  image: string;
  title: string;
  category: string;
  content: string;
  publishedAt: string;
  updatedAt?: string;
};

/** Bloq yazısı üçün `BlogPosting` sxemi. */
export function articleSchema(locale: SeoLocale, blog: SchemaBlog): Json {
  const url = localizedUrl(locale, `/blog/${blog.slug}`);
  const plain = stripHtml(blog.content);

  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: truncate(blog.title, 110),
    name: blog.title,
    description: truncate(plain, 200),
    articleBody: plain,
    articleSection: blog.category,
    wordCount: plain.split(/\s+/).filter(Boolean).length,
    inLanguage: locale,
    url,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    image: [blog.image],
    datePublished: blog.publishedAt,
    dateModified: blog.updatedAt ?? blog.publishedAt,
    author: { "@id": ORGANIZATION_ID },
    publisher: { "@id": ORGANIZATION_ID },
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
  };
}

/** Bloq siyahısı səhifəsi üçün `Blog` + element siyahısı. */
export function blogListSchema(
  locale: SeoLocale,
  blogs: { slug: string; title: string; publishedAt: string; image: string }[],
  listName: string
): Json {
  return {
    "@type": "Blog",
    "@id": `${localizedUrl(locale, "/blog")}#blog`,
    name: listName,
    url: localizedUrl(locale, "/blog"),
    inLanguage: locale,
    publisher: { "@id": ORGANIZATION_ID },
    blogPost: blogs.map((blog) => ({
      "@type": "BlogPosting",
      "@id": `${localizedUrl(locale, `/blog/${blog.slug}`)}#article`,
      headline: truncate(blog.title, 110),
      url: localizedUrl(locale, `/blog/${blog.slug}`),
      image: blog.image,
      datePublished: blog.publishedAt,
      author: { "@id": ORGANIZATION_ID },
    })),
  };
}

/* ------------------------------------ FAQ ----------------------------------- */

export function faqSchema(
  locale: SeoLocale,
  items: { question: string; answer: string }[],
  path = "/"
): Json {
  return {
    "@type": "FAQPage",
    "@id": `${localizedUrl(locale, path)}#faq`,
    inLanguage: locale,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/* --------------------------------- Xidmətlər -------------------------------- */

export function serviceListSchema(
  locale: SeoLocale,
  services: { title: string; description: string }[]
): Json {
  const a = ADDRESS[locale];

  return {
    "@type": "ItemList",
    "@id": `${localizedUrl(locale, "/services")}#itemlist`,
    name: copy(locale).breadcrumb.services,
    numberOfItems: services.length,
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        serviceType: service.title,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "City", name: a.locality },
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: localizedUrl(locale, "/cars"),
          servicePhone: CONTACT.phoneE164,
        },
      },
    })),
  };
}

/* --------------------------------- Yığıcı ----------------------------------- */

/** Bir neçə sxemi tək `@graph` sənədinə yığır. */
export function graph(...nodes: (Json | null | undefined | false)[]): Json {
  return {
    "@context": "https://schema.org",
    "@graph": nodes.filter(Boolean) as Json[],
  };
}
