/**
 * Saytın texniki SEO / GEO-SEO konfiqurasiyası.
 *
 * Burada YALNIZ məlumat və köməkçi funksiyalar var — heç bir vizual komponent.
 * Həm server, həm də client komponentlərdən import oluna bilər (prisma/server-only YOXDUR).
 *
 *   import { SITE_URL, alternatesFor, seoCopy } from "@/lib/seo";
 */

export const LOCALES = ["az", "en", "ru"] as const;
export type SeoLocale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: SeoLocale = "az";

/** Canonical / hreflang / sitemap üçün əsas domen. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://rentcarbaku.az"
).replace(/\/+$/, "");

export const SITE_NAME = "RentCarBaku";
export const SITE_LEGAL_NAME = "RentCarBaku — Premium Car Rental Baku";

/** OpenGraph üçün hazır 1200x630 şəkil (public/og-image.jpg). */
export const OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
} as const;

/* ------------------------------- Şirkət / GEO ------------------------------- */

/** Əlaqə məlumatları — Footer və ContactClient-dəki dəyərlərlə eynidir. */
export const CONTACT = {
  phone: "+994 50 123 45 67",
  /** tel: və schema üçün E.164 format. */
  phoneE164: "+994501234567",
  whatsapp: "994500000000",
  email: "info@rentcarbaku.az",
  /** ContactClient-dəki Google Maps embed-indən götürülüb. */
  geo: { latitude: 40.3771908, longitude: 49.8517578 },
  openingHours: { opens: "09:00", closes: "22:00" },
  priceRange: "₼₼₼₼",
} as const;

/** Port Baku Towers ünvanı — hər dil üçün. */
export const ADDRESS: Record<
  SeoLocale,
  {
    street: string;
    locality: string;
    region: string;
    postalCode: string;
    country: string;
    countryName: string;
  }
> = {
  az: {
    street: "Port Baku Towers, Neftçilər pr. 153",
    locality: "Bakı",
    region: "Bakı",
    postalCode: "AZ1010",
    country: "AZ",
    countryName: "Azərbaycan",
  },
  en: {
    street: "Port Baku Towers, Neftchilar Ave 153",
    locality: "Baku",
    region: "Baku",
    postalCode: "AZ1010",
    country: "AZ",
    countryName: "Azerbaijan",
  },
  ru: {
    street: "Port Baku Towers, пр. Нефтчиляр 153",
    locality: "Баку",
    region: "Баку",
    postalCode: "AZ1010",
    country: "AZ",
    countryName: "Азербайджан",
  },
};

/** Xidmət göstərilən əsas GEO nöqtələr — LocalBusiness `areaServed` üçün. */
export const AREA_SERVED: Record<SeoLocale, string[]> = {
  az: [
    "Bakı",
    "Heydər Əliyev Beynəlxalq Aeroportu",
    "Abşeron",
    "Sumqayıt",
    "Qəbələ",
    "Şahdağ",
    "Azərbaycan",
  ],
  en: [
    "Baku",
    "Heydar Aliyev International Airport",
    "Absheron",
    "Sumqayit",
    "Gabala",
    "Shahdag",
    "Azerbaijan",
  ],
  ru: [
    "Баку",
    "Международный аэропорт Гейдара Алиева",
    "Абшерон",
    "Сумгаит",
    "Габала",
    "Шахдаг",
    "Азербайджан",
  ],
};

/** Footer-dəki sosial linklər — schema `sameAs` üçün. Boş olanlar avtomatik atılır. */
export const SOCIAL_PROFILES: string[] = [];

/* --------------------------------- URL-lər --------------------------------- */

/** "/cars" -> "https://rentcarbaku.az/cars" */
export function absoluteUrl(path = "/"): string {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** ("en", "/cars") -> "/en/cars" ; ("az", "/") -> "/az" */
export function localizedPath(locale: SeoLocale, path = "/"): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean}`;
}

/** ("en", "/cars") -> "https://rentcarbaku.az/en/cars" */
export function localizedUrl(locale: SeoLocale, path = "/"): string {
  return absoluteUrl(localizedPath(locale, path));
}

/**
 * Bir səhifənin hər dildəki yolu.
 *
 * Slug-lar dilə görə fərqlənir (`/az/cars/ultra-luks` ↔ `/en/cars/ultra-luxury`),
 * ona görə hreflang cütləri sadə sətir yolu ilə qurula bilməz — yol xəritəsi lazımdır.
 */
export type LocalizedPaths = Record<SeoLocale, string>;

/** Eyni yolu bütün dillər üçün təkrarlayır (slug tərcümə olunmayan səhifələr). */
export function samePathForAll(path: string): LocalizedPaths {
  return { az: path, en: path, ru: path };
}

/**
 * Next.js Metadata `alternates` bloku: canonical + bütün dillər üçün hreflang.
 *
 * `path` iki formada verilə bilər:
 *  - sətir — bütün dillərdə eyni yol: `alternatesFor(lang, "/cars")`
 *  - yol xəritəsi — dilə görə fərqli slug:
 *    `alternatesFor(lang, { az: "/cars/ultra-luks", en: "/cars/ultra-luxury", ru: "..." })`
 *
 * Yol dil prefiksi OLMADAN verilir.
 *
 * x-default olaraq default dil (az) səhifəsi göstərilir — həmin URL 200 qaytarır,
 * kök URL isə middleware tərəfindən yönləndirilir.
 */
export function alternatesFor(
  locale: SeoLocale,
  path: string | LocalizedPaths = "/"
) {
  const paths: LocalizedPaths =
    typeof path === "string" ? samePathForAll(path) : path;

  const languages: Record<string, string> = {};
  for (const l of LOCALES) languages[l] = localizedUrl(l, paths[l]);
  languages["x-default"] = localizedUrl(DEFAULT_LOCALE, paths[DEFAULT_LOCALE]);

  return {
    canonical: localizedUrl(locale, paths[locale]),
    languages,
  };
}

/**
 * Kateqoriya səhifəsinin URL seqmenti — hər dildə fərqlidir.
 * `/az/cars/kateqoriya/suv`, `/en/cars/category/suv`, `/ru/cars/kategoriya/vnedorozhnik`
 */
export const CATEGORY_SEGMENT: Record<SeoLocale, string> = {
  az: "kateqoriya",
  en: "category",
  ru: "kategoriya",
};

/** ("en", "suv") -> "/cars/category/suv" (dil prefiksi olmadan). */
export function categoryPath(locale: SeoLocale, slug: string): string {
  return `/cars/${CATEGORY_SEGMENT[locale]}/${slug}`;
}

/* ------------------------------ OpenGraph / Twitter --------------------------- */

type OgInput = {
  title: string;
  description: string;
  /** Dil prefiksi olmadan yol: "/", "/cars", "/blog/2" */
  path: string;
  /**
   * Şəkil URL-i.
   *  - verilməsə → statik `/og-image.jpg`;
   *  - `null` → `images` bloku ÜMUMİYYƏTLƏ yazılmır.
   *
   * `null` variantı `opengraph-image.tsx` (next/og) marşrutu olan səhifələr
   * üçündür: metadata obyektində `openGraph.images` varsa, Next fayl əsaslı
   * dinamik şəkli ƏVƏZ ETMİR, sadəcə ondan imtina edir. Yəni dinamik kartın
   * işləməsi üçün burada heç nə yazılmamalıdır.
   */
  image?: string | null;
  imageAlt?: string;
  type?: "website" | "article";
  article?: {
    publishedTime?: string;
    modifiedTime?: string;
    section?: string;
    tags?: string[];
    authors?: string[];
  };
};

/**
 * Tam OpenGraph bloku.
 *
 * Next.js-də səhifədəki `openGraph` obyekti layout-dakını TAM əvəz edir
 * (sahə-sahə birləşdirmir) — ona görə siteName / locale / alternateLocale
 * hər səhifədə yenidən verilməlidir. Bu köməkçi məhz onun üçündür.
 */
export function openGraphFor(locale: SeoLocale, input: OgInput) {
  const base = {
    type: input.type ?? ("website" as const),
    siteName: SITE_NAME,
    locale: OG_LOCALE[locale],
    alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
    url: localizedUrl(locale, input.path),
    title: input.title,
    description: input.description,
    ...(input.article ?? {}),
  };

  // `null` → dinamik `opengraph-image` marşrutu şəkli özü əlavə edir.
  if (input.image === null) return base;

  const image = input.image ?? OG_IMAGE.url;

  return {
    ...base,
    images: [
      {
        url: image,
        ...(image === OG_IMAGE.url
          ? { width: OG_IMAGE.width, height: OG_IMAGE.height, type: OG_IMAGE.type }
          : {}),
        alt: input.imageAlt ?? input.title,
      },
    ],
  };
}

/** Tam Twitter Card bloku. */
export function twitterFor(input: {
  title: string;
  description: string;
  /** `null` → şəkil yazılmır (dinamik `twitter-image`/`opengraph-image` işləyir). */
  image?: string | null;
}) {
  const base = {
    card: "summary_large_image" as const,
    title: input.title,
    description: input.description,
  };

  if (input.image === null) return base;

  return { ...base, images: [input.image ?? OG_IMAGE.url] };
}

/* --------------------------------- Dil kodları -------------------------------- */

export const OG_LOCALE: Record<SeoLocale, string> = {
  az: "az_AZ",
  en: "en_US",
  ru: "ru_RU",
};

export const HTML_LANG: Record<SeoLocale, string> = {
  az: "az",
  en: "en",
  ru: "ru",
};

export const INTL_LOCALE: Record<SeoLocale, string> = {
  az: "az-AZ",
  en: "en-US",
  ru: "ru-RU",
};

export function toSeoLocale(value: string | undefined): SeoLocale {
  return (LOCALES as readonly string[]).includes(value ?? "")
    ? (value as SeoLocale)
    : DEFAULT_LOCALE;
}

/* ------------------------------ Əlaqə köməkçiləri ---------------------------- */

/**
 * Nömrəni E.164 formatına salır: "+994 50 123 45 67" -> "+994501234567".
 * `tel:` linkləri və schema `telephone` sahəsi üçün.
 */
export function toE164(value: string): string {
  const digits = value.replace(/[^\d]/g, "");
  return digits === "" ? "" : `+${digits}`;
}

/** wa.me üçün yalnız rəqəmlər: "+994 50 123 45 67" -> "994501234567". */
export function toWhatsAppNumber(value: string): string {
  return value.replace(/[^\d]/g, "");
}

/**
 * Azərbaycan nömrəsini oxunaqlı formata salır:
 * "+994501234567" -> "+994 50 123 45 67". Format tanınmırsa dəyər olduğu kimi qalır.
 */
export function formatPhone(value: string): string {
  const digits = value.replace(/[^\d]/g, "");
  if (digits.length !== 12 || !digits.startsWith("994")) return value;
  return `+${digits.slice(0, 3)} ${digits.slice(3, 5)} ${digits.slice(5, 8)} ${digits.slice(8, 10)} ${digits.slice(10, 12)}`;
}

/**
 * Sosial profil linki `sameAs` üçün yararlıdırmı?
 *
 * "https://instagram.com/" kimi kök ünvanlar QƏBUL EDİLMİR — onlar konkret
 * profili göstərmir və struktur datada yanlış entity siqnalı yaradır.
 * Yalnız yol hissəsi olan (məs. "https://instagram.com/rentcarbaku") linklər keçir.
 */
export function isUsableProfileUrl(value: string): boolean {
  const url = value.trim();
  if (url === "") return false;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return false;
    return parsed.pathname.replace(/\/+$/, "") !== "";
  } catch {
    return false;
  }
}

/* ------------------------------ Mətn köməkçiləri ----------------------------- */

/** HTML məzmundan təmiz mətn çıxarır (meta description / schema üçün). */
export function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

/** Meta description üçün mətni sözü kəsmədən qısaldır. */
export function truncate(text: string, max = 160): string {
  const clean = text.trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.5 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}


/**
 * Rus dilində say formaları: 1 автомобиль / 2 автомобиля / 5 автомобилей.
 * 11–14 istisnadır — həmişə `many` forması.
 */
export function ruPlural(n: number, one: string, few: string, many: string): string {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 14) return many;
  const mod10 = n % 10;
  if (mod10 === 1) return one;
  if (mod10 >= 2 && mod10 <= 4) return few;
  return many;
}

/* ------------------------------- SEO mətnləri -------------------------------- */

type PageCopy = { title: string; description: string };

type SeoCopy = {
  /** <html lang> və OG üçün oxunaqlı dil adı. */
  languageName: string;
  siteDescription: string;
  keywords: string[];
  /** Səhifə başlıqlarının sonuna əlavə olunan şablon. */
  titleTemplate: string;
  home: PageCopy;
  cars: PageCopy;
  blog: PageCopy;
  services: PageCopy;
  about: PageCopy;
  contact: PageCopy;
  terms: PageCopy;
  notFound: PageCopy;
  /** Dinamik səhifələr üçün şablonlar. */
  carTitle: (name: string, category: string) => string;
  /**
   * Kateqoriya landing səhifəsi.
   * `count` və `minPrice` BAZADAN hesablanır — mətndə uydurma rəqəm yoxdur.
   */
  categoryTitle: (name: string) => string;
  categoryDescription: (name: string, count: number, minPrice: number) => string;
  /** Səhifənin ilk (cavab-öndə) cümləsi — AI mühərrikləri üçün sitat mənbəyi. */
  categoryIntro: (name: string, count: number, minPrice: number) => string;
  carDescription: (name: string, price: string, category: string) => string;
  carImageAlt: (name: string, category: string) => string;
  blogImageAlt: (title: string) => string;
  heroImageAlt: string;
  videoBannerImageAlt: string;
  aboutImageAlt: string;
  /** Breadcrumb etiketləri. */
  breadcrumb: {
    home: string;
    cars: string;
    categories: string;
    blog: string;
    services: string;
    about: string;
    contact: string;
    terms: string;
  };
  /** Aria etiketləri (əlçatanlıq). */
  aria: {
    mainNav: string;
    categoryNav: string;
    openMenu: string;
    closeMenu: string;
    languageSwitcher: string;
    switchTo: (lang: string) => string;
    homeLink: string;
    whatsapp: string;
    footerNav: string;
    legalNav: string;
    socialNav: string;
    instagram: string;
    linkedin: string;
    map: string;
    carLink: (name: string) => string;
    blogLink: (title: string) => string;
    faqToggle: (question: string) => string;
    filterBy: (category: string) => string;
    searchSubmit: string;
    backToCars: string;
    backToBlog: string;
    phone: string;
    email: string;
  };
  /** LocalBusiness schema üçün şirkət təsviri. */
  businessDescription: string;
  serviceCatalog: string[];
};

export const seoCopy: Record<SeoLocale, SeoCopy> = {
  az: {
    languageName: "Azərbaycan dili",
    titleTemplate: `%s | ${SITE_NAME}`,
    siteDescription:
      "Bakıda premium avtomobil icarəsi: Mercedes, Porsche, BMW, Rolls-Royce, Lamborghini. Tam KASKO sığorta, depozitsiz icarə, aeroporta və otelə pulsuz çatdırılma. 24/7 dəstək.",
    keywords: [
      "rent a car Baku",
      "Bakıda avtomobil icarəsi",
      "maşın kirayəsi Bakı",
      "premium avtomobil icarəsi",
      "lüks maşın kirayəsi Bakı",
      "depozitsiz avtomobil icarəsi",
      "aeroportda maşın icarəsi",
      "sürücü ilə avtomobil icarəsi Bakı",
      "Port Baku Towers rent a car",
    ],
    home: {
      title: "Bakıda Premium Avtomobil İcarəsi",
      description:
        "RentCarBaku ilə Bakıda lüks avtomobil icarə edin — Mercedes G63, Porsche 911, Rolls-Royce Cullinan və daha çoxu. Tam KASKO, depozitsiz icarə və aeroporta pulsuz çatdırılma.",
    },
    cars: {
      title: "Avtomobil Parkı — İcarəyə Lüks Maşınlar",
      description:
        "Bakının ən geniş premium avtomobil kolleksiyası. SUV, sport, biznes və ultra lüks sinif maşınlar gündəlik 400₼-dan. Qiymətlərə tam sığorta və çatdırılma daxildir.",
    },
    blog: {
      title: "Bloq — Avtomobil İcarəsi və Səyahət Məsləhətləri",
      description:
        "Bakıda avtomobil icarəsi, marşrutlar, sığorta və premium maşınlar haqqında faydalı məqalələr. RentCarBaku ekspertlərindən məsləhətlər.",
    },
    services: {
      title: "Xidmətlər — Tam KASKO, VIP Çatdırılma, 24/7 Dəstək",
      description:
        "RentCarBaku xidmətləri: tam KASKO sığorta, aeroporta və otelə VIP çatdırılma, 24/7 konsyerj dəstəyi və hər icarədən əvvəl peşəkar təmizlik.",
    },
    about: {
      title: "Haqqımızda — 5 İldən Artıq Premium Xidmət",
      description:
        "RentCarBaku 5 ildən artıqdır Bakıda premium avtomobil icarəsi göstərir. 1000+ məmnun müştəri, 50+ tam sığortalı lüks avtomobil.",
    },
    contact: {
      title: "Əlaqə — Port Baku Towers, Bakı",
      description:
        "RentCarBaku ilə əlaqə: Port Baku Towers, Neftçilər pr. 153, Bakı. Telefon +994 50 123 45 67, hər gün 09:00–22:00. WhatsApp ilə dərhal sifariş.",
    },
    terms: {
      title: "İcarə Şərtləri və Qaydaları",
      description:
        "RentCarBaku icarə şərtləri: sürücü tələbləri, ödəniş və depozit qaydaları, KASKO sığorta əhatəsi və gündəlik yürüş limiti.",
    },
    notFound: {
      title: "Səhifə tapılmadı",
      description: "Axtardığınız səhifə mövcud deyil və ya köçürülüb.",
    },
    carTitle: (name, category) => `${name} İcarəsi Bakıda — ${category}`,
    categoryTitle: (name) => `${name} İcarəsi Bakıda — Qiymətlər və Model Siyahısı`,
    categoryDescription: (name, count, minPrice) =>
      `Bakıda ${name} kateqoriyasında ${count} avtomobil icarəyə verilir. Gündəlik tarif ${minPrice}₼-dan başlayır. Model, mühərrik və qiymət müqayisəsi.`,
    categoryIntro: (name, count, minPrice) =>
      `Bakıda ${name} kateqoriyasında ${count} avtomobil icarəyə verilir və gündəlik tarif ${minPrice}₼-dan başlayır.`,
    carDescription: (name, price, category) =>
      `${name} (${category}) Bakıda gündəlik ${price}₼-dan icarəyə. Tam KASKO sığorta, depozit tələb olunmur, aeroporta və otelə pulsuz çatdırılma.`,
    carImageAlt: (name, category) =>
      `${name} — Bakıda icarəyə verilən ${category} sinif premium avtomobil`,
    blogImageAlt: (title) => `${title} — RentCarBaku bloq məqaləsi`,
    heroImageAlt:
      "Bakıda icarəyə verilən lüks avtomobilin gecə işıqlarında detal görüntüsü",
    videoBannerImageAlt:
      "Premium avtomobilin salonu — RentCarBaku icarə parkı",
    aboutImageAlt:
      "RentCarBaku komandası və Bakıdakı premium avtomobil parkı",
    breadcrumb: {
      home: "Ana səhifə",
      cars: "Avtomobillər",
      categories: "Kateqoriyalar",
      blog: "Bloq",
      services: "Xidmətlər",
      about: "Haqqımızda",
      contact: "Əlaqə",
      terms: "İcarə şərtləri",
    },
    aria: {
      mainNav: "Əsas naviqasiya",
      categoryNav: "Avtomobil kateqoriyaları",
      openMenu: "Menyunu aç",
      closeMenu: "Menyunu bağla",
      languageSwitcher: "Sayt dilini dəyiş",
      switchTo: (lang) => `Saytı ${lang} dilinə keçir`,
      homeLink: "RentCarBaku ana səhifəsi",
      whatsapp: "WhatsApp ilə sifariş et",
      footerNav: "Şirkət linkləri",
      legalNav: "Hüquqi linklər",
      socialNav: "Sosial şəbəkələr",
      instagram: "RentCarBaku Instagram səhifəsi",
      linkedin: "RentCarBaku LinkedIn səhifəsi",
      map: "Port Baku Towers ofisimizin xəritədəki yeri",
      carLink: (name) => `${name} avtomobilinin detallarına bax`,
      blogLink: (title) => `“${title}” məqaləsini oxu`,
      faqToggle: (q) => `Cavabı göstər: ${q}`,
      filterBy: (category) => `${category} kateqoriyası üzrə filtrlə`,
      searchSubmit: "Avtomobil axtar",
      backToCars: "Avtomobil siyahısına qayıt",
      backToBlog: "Bloq siyahısına qayıt",
      phone: "Bizə zəng et",
      email: "Bizə e-poçt göndər",
    },
    businessDescription:
      "RentCarBaku — Bakıda premium və lüks avtomobil icarəsi şirkəti. Tam KASKO sığortalı avtopark, depozitsiz icarə, aeroporta və otelə VIP çatdırılma, 24/7 dəstək.",
    serviceCatalog: [
      "Lüks avtomobil icarəsi",
      "SUV icarəsi",
      "Sport avtomobil icarəsi",
      "Biznes sinif avtomobil icarəsi",
      "Toy avtomobili icarəsi",
      "Aeroporta transfer və çatdırılma",
      "Sürücü ilə avtomobil icarəsi",
      "Uzunmüddətli korporativ icarə",
    ],
  },

  en: {
    languageName: "English",
    titleTemplate: `%s | ${SITE_NAME}`,
    siteDescription:
      "Premium car rental in Baku, Azerbaijan: Mercedes, Porsche, BMW, Rolls-Royce, Lamborghini. Full CASCO insurance, no deposit, free airport and hotel delivery. 24/7 support.",
    keywords: [
      "rent a car Baku",
      "car rental Baku",
      "luxury car rental Azerbaijan",
      "premium car hire Baku",
      "no deposit car rental Baku",
      "Baku airport car rental",
      "chauffeur car rental Baku",
      "SUV rental Baku",
      "Port Baku Towers car rental",
    ],
    home: {
      title: "Premium Car Rental in Baku",
      description:
        "Rent a luxury car in Baku with RentCarBaku — Mercedes G63, Porsche 911, Rolls-Royce Cullinan and more. Full CASCO insurance, no deposit and free airport delivery.",
    },
    cars: {
      title: "Our Fleet — Luxury Cars for Rent in Baku",
      description:
        "Baku's largest premium car collection. SUV, sport, business and ultra luxury class vehicles from 400 AZN per day. Full insurance and delivery included.",
    },
    blog: {
      title: "Blog — Car Rental and Travel Tips in Azerbaijan",
      description:
        "Useful articles about renting a car in Baku, road trips, insurance and premium vehicles. Expert advice from the RentCarBaku team.",
    },
    services: {
      title: "Services — Full CASCO, VIP Delivery, 24/7 Support",
      description:
        "RentCarBaku services: full CASCO insurance, VIP delivery to the airport or your hotel, 24/7 concierge support and professional detailing before every rental.",
    },
    about: {
      title: "About Us — 5+ Years of Premium Service in Baku",
      description:
        "RentCarBaku has been providing premium car rental in Baku for over 5 years. 1000+ happy customers and 50+ fully insured luxury vehicles.",
    },
    contact: {
      title: "Contact Us — Port Baku Towers, Baku",
      description:
        "Contact RentCarBaku: Port Baku Towers, Neftchilar Ave 153, Baku. Phone +994 50 123 45 67, open daily 09:00–22:00. Instant booking via WhatsApp.",
    },
    terms: {
      title: "Rental Terms & Conditions",
      description:
        "RentCarBaku rental terms: driver requirements, payment and deposit rules, CASCO insurance coverage and daily mileage limits.",
    },
    notFound: {
      title: "Page not found",
      description: "The page you are looking for does not exist or has moved.",
    },
    carTitle: (name, category) => `Rent ${name} in Baku — ${category}`,
    categoryTitle: (name) => `${name} Car Rental in Baku — Prices and Model List`,
    categoryDescription: (name, count, minPrice) =>
      `${count} ${count === 1 ? "car is" : "cars are"} available for rent in the ${name} category in Baku. Daily rates start from ${minPrice} AZN. Compare models, engines and prices.`,
    categoryIntro: (name, count, minPrice) =>
      `${count} ${count === 1 ? "car" : "cars"} in the ${name} category ${count === 1 ? "is" : "are"} available for rent in Baku, and daily rates start from ${minPrice} AZN.`,
    carDescription: (name, price, category) =>
      `Rent a ${name} (${category}) in Baku from ${price} AZN per day. Full CASCO insurance, no deposit required, free delivery to the airport or your hotel.`,
    carImageAlt: (name, category) =>
      `${name} — ${category} premium car available for rent in Baku`,
    blogImageAlt: (title) => `${title} — RentCarBaku blog article`,
    heroImageAlt:
      "Close-up of a luxury rental car at night on the streets of Baku",
    videoBannerImageAlt: "Interior of a premium RentCarBaku rental vehicle",
    aboutImageAlt: "The RentCarBaku team and premium vehicle fleet in Baku",
    breadcrumb: {
      home: "Home",
      cars: "Cars",
      categories: "Categories",
      blog: "Blog",
      services: "Services",
      about: "About Us",
      contact: "Contact",
      terms: "Rental Terms",
    },
    aria: {
      mainNav: "Main navigation",
      categoryNav: "Car categories",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      languageSwitcher: "Change site language",
      switchTo: (lang) => `Switch site language to ${lang}`,
      homeLink: "RentCarBaku home page",
      whatsapp: "Order via WhatsApp",
      footerNav: "Company links",
      legalNav: "Legal links",
      socialNav: "Social networks",
      instagram: "RentCarBaku on Instagram",
      linkedin: "RentCarBaku on LinkedIn",
      map: "Map showing our Port Baku Towers office",
      carLink: (name) => `View details for ${name}`,
      blogLink: (title) => `Read the article “${title}”`,
      faqToggle: (q) => `Show answer: ${q}`,
      filterBy: (category) => `Filter by ${category} category`,
      searchSubmit: "Search cars",
      backToCars: "Back to the car list",
      backToBlog: "Back to the blog list",
      phone: "Call us",
      email: "Email us",
    },
    businessDescription:
      "RentCarBaku is a premium and luxury car rental company in Baku, Azerbaijan. Fully CASCO-insured fleet, no-deposit rentals, VIP airport and hotel delivery, 24/7 support.",
    serviceCatalog: [
      "Luxury car rental",
      "SUV rental",
      "Sports car rental",
      "Business class car rental",
      "Wedding car rental",
      "Airport transfer and delivery",
      "Chauffeur-driven car rental",
      "Long-term corporate rental",
    ],
  },

  ru: {
    languageName: "Русский",
    titleTemplate: `%s | ${SITE_NAME}`,
    siteDescription:
      "Аренда премиум автомобилей в Баку: Mercedes, Porsche, BMW, Rolls-Royce, Lamborghini. Полное КАСКО, аренда без депозита, бесплатная доставка в аэропорт и отель. Поддержка 24/7.",
    keywords: [
      "аренда авто Баку",
      "прокат машин Баку",
      "аренда автомобиля Азербайджан",
      "прокат премиум авто Баку",
      "аренда без депозита Баку",
      "аренда авто в аэропорту Баку",
      "аренда авто с водителем Баку",
      "прокат внедорожников Баку",
      "rent a car Baku",
    ],
    home: {
      title: "Аренда премиум автомобилей в Баку",
      description:
        "Арендуйте люксовый автомобиль в Баку с RentCarBaku — Mercedes G63, Porsche 911, Rolls-Royce Cullinan и другие. Полное КАСКО, без депозита, бесплатная доставка в аэропорт.",
    },
    cars: {
      title: "Автопарк — люксовые автомобили в аренду",
      description:
        "Крупнейшая коллекция премиум автомобилей в Баку. Внедорожники, спорткары, бизнес и ультра-люкс класс от 400₼ в сутки. Страховка и доставка включены.",
    },
    blog: {
      title: "Блог — аренда авто и советы путешественникам",
      description:
        "Полезные статьи об аренде автомобиля в Баку, маршрутах, страховке и премиум автомобилях. Советы экспертов RentCarBaku.",
    },
    services: {
      title: "Услуги — полное КАСКО, VIP-доставка, поддержка 24/7",
      description:
        "Услуги RentCarBaku: полное КАСКО, VIP-доставка в аэропорт или отель, консьерж-поддержка 24/7 и профессиональная химчистка перед каждой арендой.",
    },
    about: {
      title: "О нас — более 5 лет премиум сервиса в Баку",
      description:
        "RentCarBaku более 5 лет предоставляет услуги аренды премиум автомобилей в Баку. 1000+ довольных клиентов и 50+ застрахованных люксовых автомобилей.",
    },
    contact: {
      title: "Контакты — Port Baku Towers, Баку",
      description:
        "Свяжитесь с RentCarBaku: Port Baku Towers, пр. Нефтчиляр 153, Баку. Телефон +994 50 123 45 67, ежедневно 09:00–22:00. Мгновенный заказ через WhatsApp.",
    },
    terms: {
      title: "Условия аренды",
      description:
        "Условия аренды RentCarBaku: требования к водителю, оплата и депозит, покрытие КАСКО и суточный лимит пробега.",
    },
    notFound: {
      title: "Страница не найдена",
      description: "Запрашиваемая страница не существует или была перемещена.",
    },
    carTitle: (name, category) => `Аренда ${name} в Баку — ${category}`,
    categoryTitle: (name) => `Аренда ${name} в Баку — цены и список моделей`,
    categoryDescription: (name, count, minPrice) =>
      `В Баку в категории «${name}» ${ruPlural(count, "доступен", "доступно", "доступно")} ${count} ${ruPlural(count, "автомобиль", "автомобиля", "автомобилей")}. Суточный тариф — от ${minPrice} ₼. Сравнение моделей, двигателей и цен.`,
    categoryIntro: (name, count, minPrice) =>
      `В Баку в категории «${name}» ${ruPlural(count, "доступен", "доступно", "доступно")} ${count} ${ruPlural(count, "автомобиль", "автомобиля", "автомобилей")}, а суточный тариф начинается от ${minPrice} ₼.`,
    carDescription: (name, price, category) =>
      `Аренда ${name} (${category}) в Баку от ${price}₼ в сутки. Полное КАСКО, без депозита, бесплатная доставка в аэропорт или отель.`,
    carImageAlt: (name, category) =>
      `${name} — премиум автомобиль класса ${category} в аренду в Баку`,
    blogImageAlt: (title) => `${title} — статья блога RentCarBaku`,
    heroImageAlt:
      "Крупный план люксового автомобиля напрокат на ночных улицах Баку",
    videoBannerImageAlt: "Салон премиум автомобиля из автопарка RentCarBaku",
    aboutImageAlt: "Команда RentCarBaku и премиум автопарк в Баку",
    breadcrumb: {
      home: "Главная",
      cars: "Автомобили",
      categories: "Категории",
      blog: "Блог",
      services: "Услуги",
      about: "О нас",
      contact: "Контакты",
      terms: "Условия аренды",
    },
    aria: {
      mainNav: "Основная навигация",
      categoryNav: "Категории автомобилей",
      openMenu: "Открыть меню",
      closeMenu: "Закрыть меню",
      languageSwitcher: "Сменить язык сайта",
      switchTo: (lang) => `Переключить сайт на ${lang}`,
      homeLink: "Главная страница RentCarBaku",
      whatsapp: "Заказать через WhatsApp",
      footerNav: "Ссылки компании",
      legalNav: "Правовые ссылки",
      socialNav: "Социальные сети",
      instagram: "RentCarBaku в Instagram",
      linkedin: "RentCarBaku в LinkedIn",
      map: "Карта с расположением нашего офиса в Port Baku Towers",
      carLink: (name) => `Посмотреть детали ${name}`,
      blogLink: (title) => `Читать статью «${title}»`,
      faqToggle: (q) => `Показать ответ: ${q}`,
      filterBy: (category) => `Фильтровать по категории ${category}`,
      searchSubmit: "Искать автомобили",
      backToCars: "Вернуться к списку автомобилей",
      backToBlog: "Вернуться к списку блога",
      phone: "Позвонить нам",
      email: "Написать нам",
    },
    businessDescription:
      "RentCarBaku — компания по аренде премиум и люксовых автомобилей в Баку, Азербайджан. Автопарк с полным КАСКО, аренда без депозита, VIP-доставка в аэропорт и отель, поддержка 24/7.",
    serviceCatalog: [
      "Аренда люксовых автомобилей",
      "Аренда внедорожников",
      "Аренда спорткаров",
      "Аренда автомобилей бизнес-класса",
      "Аренда свадебных автомобилей",
      "Трансфер и доставка в аэропорт",
      "Аренда автомобиля с водителем",
      "Долгосрочная корпоративная аренда",
    ],
  },
};

/** Qısayol: `seoCopy[locale]`. */
export function copy(locale: SeoLocale) {
  return seoCopy[locale];
}
