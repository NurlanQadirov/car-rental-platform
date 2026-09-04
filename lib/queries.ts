import "server-only";

import { prisma } from "@/lib/prisma";
import { LOCALES, tr, type Locale } from "@/lib/i18n";
import { sanitizeHtml } from "@/lib/sanitize";
import {
  ADDRESS,
  CONTACT,
  formatPhone,
  isUsableProfileUrl,
  toE164,
  toWhatsAppNumber,
} from "@/lib/seo";

/**
 * Saytın (frontend) YEGANƏ məlumat qatı.
 *
 * Admin paneldə 3 dildə saxlanılan məzmunu bir dilə "yastılayır", beləliklə
 * səhifə komponentləri `car.model` kimi sadə sahələrlə işləyir.
 *
 * QAYDA: ictimai səhifələr birbaşa `prisma`-ya müraciət etmir — hər şey buradan
 * keçir. Beləliklə admin paneldən əlavə edilən avtomobil/məqalə eyni anda həm
 * səhifədə, həm sitemap-da, həm də JSON-LD sxemində görünür.
 *
 * Tarixlər həmişə **ISO sətir** kimi qaytarılır (client komponentlərə ötürülür və
 * serverdə formatlanır — hidratasiya uyğunsuzluğu olmasın deyə). Yalnız sitemap
 * üçün nəzərdə tutulmuş funksiyalar `Date` qaytarır.
 *
 * İstifadə:
 *   const cars = await getCars(lang);
 */

/* ------------------------------- Köməkçilər -------------------------------- */

/** Sətrin 3 dilli slug sütunlarını {az, en, ru} obyektinə yığır. */
type SlugRow = { slugAz: string; slugEn: string; slugRu: string };

function slugsOf(row: SlugRow): Record<Locale, string> {
  return { az: row.slugAz, en: row.slugEn, ru: row.slugRu };
}

/**
 * Slug və ya köhnə rəqəm ID-si üzrə axtarış şərti.
 *
 * Köhnə `/cars/1` tipli linklər sınmasın deyə rəqəm ID-si də qəbul edilir;
 * səhifə sonra 301 ilə düzgün slug ünvanına yönləndirir.
 */
function refWhere(ref: string) {
  if (/^\d+$/.test(ref)) return { id: Number(ref) };
  return { OR: [{ slugAz: ref }, { slugEn: ref }, { slugRu: ref }] };
}

function localeToIntl(locale: Locale) {
  return locale === "az" ? "az-AZ" : locale === "ru" ? "ru-RU" : "en-US";
}

/** "12 Yanvar, 2025" — səhifədə görünən tarix. */
function formatDate(date: Date, locale: Locale): string {
  return date.toLocaleDateString(localeToIntl(locale), {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

/* --------------------------------- Avtomobillər -------------------------------- */

export async function getCars(locale: Locale, options?: { featuredOnly?: boolean }) {
  const cars = await prisma.car.findMany({
    where: options?.featuredOnly ? { isFeatured: true } : undefined,
    orderBy: [{ order: "asc" }, { id: "asc" }],
    include: { category: true },
  });

  return cars.map((car) => ({
    id: car.id,
    image: car.image,
    model: tr(car, "model", locale),
    description: tr(car, "desc", locale),
    brand: car.brand,
    category: tr(car.category, "name", locale),
    categoryId: car.categoryId,
    categorySlug: slugsOf(car.category)[locale],
    slug: slugsOf(car)[locale],
    slugs: slugsOf(car),
    price: car.pricePerDay,
    specs: {
      speed: car.maxSpeed,
      power: car.power,
      seats: String(car.seats),
      fuel: car.fuel,
      engine: car.engine,
      year: car.year,
    },
    updatedAt: car.updatedAt.toISOString(),
  }));
}

export type CarView = Awaited<ReturnType<typeof getCars>>[number];

/**
 * Avtomobili slug VƏ YA köhnə rəqəm ID-si ilə tapır.
 *
 * `ref` cari dilin slug-ı deyilsə (başqa dilin slug-ı və ya rəqəm ID),
 * səhifə `car.slug` ilə müqayisə edib 301 yönləndirmə edir.
 */
export async function getCarByRef(ref: string, locale: Locale): Promise<CarView | null> {
  const car = await prisma.car.findFirst({
    where: refWhere(ref),
    include: { category: true },
  });

  if (!car) return null;

  return {
    id: car.id,
    image: car.image,
    model: tr(car, "model", locale),
    description: tr(car, "desc", locale),
    brand: car.brand,
    category: tr(car.category, "name", locale),
    categoryId: car.categoryId,
    categorySlug: slugsOf(car.category)[locale],
    slug: slugsOf(car)[locale],
    slugs: slugsOf(car),
    price: car.pricePerDay,
    specs: {
      speed: car.maxSpeed,
      power: car.power,
      seats: String(car.seats),
      fuel: car.fuel,
      engine: car.engine,
      year: car.year,
    },
    updatedAt: car.updatedAt.toISOString(),
  };
}

/**
 * Eyni kateqoriyadakı digər avtomobillər — detal səhifəsinin altındakı
 * "oxşar avtomobillər" bloku və daxili keçidlər üçün.
 * Kateqoriyada kifayət qədər avtomobil yoxdursa qalanı digər kateqoriyalardan
 * tamamlanır (blok həmişə dolu görünsün).
 */
export async function getRelatedCars(
  car: Pick<CarView, "id" | "categoryId">,
  locale: Locale,
  limit = 4
): Promise<CarView[]> {
  const all = await getCars(locale);
  const others = all.filter((c) => c.id !== car.id);
  const sameCategory = others.filter((c) => c.categoryId === car.categoryId);
  const rest = others.filter((c) => c.categoryId !== car.categoryId);

  return [...sameCategory, ...rest].slice(0, limit);
}

/** Markaların təkrarsız siyahısı — axtarış filtri üçün (tərcümə olunmur). */
export async function getBrands(): Promise<string[]> {
  const rows = await prisma.car.findMany({
    distinct: ["brand"],
    select: { brand: true },
    orderBy: { brand: "asc" },
  });

  return rows.map((row) => row.brand).filter((brand) => brand.trim() !== "");
}

/* -------------------------------- Kateqoriyalar -------------------------------- */

export async function getCategories(locale: Locale) {
  const categories = await prisma.category.findMany({
    orderBy: [{ order: "asc" }, { id: "asc" }],
  });

  return categories.map((category) => ({
    id: category.id,
    name: tr(category, "name", locale),
    slug: slugsOf(category)[locale],
    slugs: slugsOf(category),
  }));
}

export type CategoryView = Awaited<ReturnType<typeof getCategories>>[number];

/** Kateqoriyanı slug (istənilən dildə) ilə tapır — landing səhifəsi üçün. */
export async function getCategoryByRef(
  ref: string,
  locale: Locale
): Promise<CategoryView | null> {
  const category = await prisma.category.findFirst({ where: refWhere(ref) });
  if (!category) return null;

  return {
    id: category.id,
    name: tr(category, "name", locale),
    slug: slugsOf(category)[locale],
    slugs: slugsOf(category),
  };
}

/** Kateqoriyaya aid avtomobillər. */
export async function getCarsByCategory(
  categoryId: number,
  locale: Locale
): Promise<CarView[]> {
  const cars = await getCars(locale);
  return cars.filter((car) => car.categoryId === categoryId);
}

/* ------------------------------------ Bloq ------------------------------------- */

export async function getBlogs(locale: Locale, options?: { limit?: number }) {
  const blogs = await prisma.blog.findMany({
    orderBy: { publishedAt: "desc" },
    take: options?.limit,
  });

  return blogs.map((blog) => ({
    id: blog.id,
    image: blog.image,
    title: tr(blog, "title", locale),
    excerpt: tr(blog, "excerpt", locale),
    category: tr(blog, "category", locale),
    slug: slugsOf(blog)[locale],
    slugs: slugsOf(blog),
    date: formatDate(blog.publishedAt, locale),
    publishedAt: blog.publishedAt.toISOString(),
    updatedAt: blog.updatedAt.toISOString(),
  }));
}

export type BlogListItem = Awaited<ReturnType<typeof getBlogs>>[number];

/** Məqaləni slug VƏ YA köhnə rəqəm ID-si ilə tapır (bax `getCarByRef`). */
export async function getBlogByRef(ref: string, locale: Locale) {
  const blog = await prisma.blog.findFirst({ where: refWhere(ref) });
  if (!blog) return null;

  return {
    id: blog.id,
    image: blog.image,
    title: tr(blog, "title", locale),
    excerpt: tr(blog, "excerpt", locale),
    /*
     * Mətn artıq yazılarkən təmizlənir, lakin oxuyarkən də təmizlənir:
     * bazada təmizləmədən ƏVVƏL yazılmış köhnə sətirlər də qorunsun deyə.
     * (`content` saytda `dangerouslySetInnerHTML` ilə göstərilir.)
     */
    content: sanitizeHtml(tr(blog, "content", locale)),
    category: tr(blog, "category", locale),
    slug: slugsOf(blog)[locale],
    slugs: slugsOf(blog),
    date: formatDate(blog.publishedAt, locale),
    publishedAt: blog.publishedAt.toISOString(),
    updatedAt: blog.updatedAt.toISOString(),
  };
}

export type BlogView = NonNullable<Awaited<ReturnType<typeof getBlogByRef>>>;

/* ---------------------------------- Xidmətlər ---------------------------------- */

export async function getServices(locale: Locale) {
  const services = await prisma.service.findMany({
    orderBy: [{ order: "asc" }, { id: "asc" }],
  });

  return services.map((service) => ({
    id: service.id,
    icon: service.icon,
    title: tr(service, "title", locale),
    description: tr(service, "desc", locale),
  }));
}

export type ServiceView = Awaited<ReturnType<typeof getServices>>[number];

/* ------------------------------------- FAQ ------------------------------------- */

export async function getFaqs(locale: Locale) {
  const faqs = await prisma.faq.findMany({ orderBy: [{ order: "asc" }, { id: "asc" }] });

  return faqs.map((faq) => ({
    id: faq.id,
    question: tr(faq, "question", locale),
    answer: tr(faq, "answer", locale),
  }));
}

export type FaqView = Awaited<ReturnType<typeof getFaqs>>[number];

/* ------------------------------ Şirkət məlumatları ----------------------------- */

export async function getCompanyInfo(locale: Locale) {
  const info = await prisma.companyInfo.findUnique({ where: { id: 1 } });

  return {
    yearsExperience: info?.yearsExperience ?? 0,
    happyClients: info?.happyClients ?? 0,
    totalCars: info?.totalCars ?? 0,
    whatsapp: info?.whatsapp ?? "",
    phone: info?.phone ?? "",
    email: info?.email ?? "",
    address: tr(info, "address", locale),
    mapLink: info?.mapLink ?? "",
    socials: {
      facebook: info?.facebook ?? "",
      instagram: info?.instagram ?? "",
      linkedin: info?.linkedin ?? "",
      tiktok: info?.tiktok ?? "",
      youtube: info?.youtube ?? "",
    },
    updatedAt: (info?.updatedAt ?? new Date(0)).toISOString(),
  };
}

export type CompanyInfoView = Awaited<ReturnType<typeof getCompanyInfo>>;

/**
 * Saytda GÖRÜNƏN və schema-ya düşən əlaqə məlumatının yeganə mənbəyi.
 *
 * Bazadakı `CompanyInfo` sətri `lib/seo.ts`-dəki statik defaultların ÜZƏRİNƏ
 * yazılır: admin paneldə telefon dəyişdirildikdə həm footer, həm əlaqə səhifəsi,
 * həm də `LocalBusiness` JSON-LD eyni anda yenilənir. Bazada sahə boşdursa
 * statik default qalır — sayt heç vaxt boş telefonla render olunmur.
 *
 * `sameAs` üçün yalnız KONKRET profil linkləri götürülür: "https://instagram.com/"
 * kimi kök ünvanlar `isUsableProfileUrl()` ilə atılır (uydurma entity siqnalı olmasın).
 */
export async function getSiteContact(locale: Locale) {
  const info = await getCompanyInfo(locale);

  const phone = info.phone.trim() !== "" ? info.phone : CONTACT.phone;
  const whatsappSource = info.whatsapp.trim() !== "" ? info.whatsapp : CONTACT.whatsapp;
  const email = info.email.trim() !== "" ? info.email : CONTACT.email;

  const socialProfiles = [
    info.socials.instagram,
    info.socials.facebook,
    info.socials.linkedin,
    info.socials.tiktok,
    info.socials.youtube,
  ].filter(isUsableProfileUrl);

  return {
    /** Ekranda göstərilən format: "+994 50 123 45 67" */
    phone: formatPhone(phone),
    /** `tel:` və schema üçün: "+994501234567" */
    phoneE164: toE164(phone),
    /** wa.me üçün: "994501234567" */
    whatsapp: toWhatsAppNumber(whatsappSource),
    email,
    address: info.address.trim() !== "" ? info.address : ADDRESS[locale].street,
    mapLink: info.mapLink,
    socials: info.socials,
    /** Schema `sameAs` — yalnız yararlı profil linkləri. */
    sameAs: socialProfiles,
    stats: {
      yearsExperience: info.yearsExperience,
      happyClients: info.happyClients,
      totalCars: info.totalCars,
    },
    updatedAt: info.updatedAt,
  };
}

export type SiteContact = Awaited<ReturnType<typeof getSiteContact>>;

/* ------------------------------ Sitemap / marşrutlar ---------------------------- */

/**
 * `generateStaticParams()` üçün: hər dil üçün HƏMİN dilin slug-ı.
 *
 * `dynamicParams` (default `true`) sayəsində build-dən SONRA admin panəldən
 * əlavə edilən sətir də ilk sorğuda render olunur və keşlənir.
 */
export async function getCarSlugParams(): Promise<{ lang: Locale; slug: string }[]> {
  const rows = await prisma.car.findMany({
    select: { slugAz: true, slugEn: true, slugRu: true },
    orderBy: [{ order: "asc" }, { id: "asc" }],
  });

  return rows.flatMap((row) =>
    LOCALES.map((lang) => ({ lang, slug: slugsOf(row)[lang] }))
  );
}

export async function getBlogSlugParams(): Promise<{ lang: Locale; slug: string }[]> {
  const rows = await prisma.blog.findMany({
    select: { slugAz: true, slugEn: true, slugRu: true },
    orderBy: { publishedAt: "desc" },
  });

  return rows.flatMap((row) =>
    LOCALES.map((lang) => ({ lang, slug: slugsOf(row)[lang] }))
  );
}

export async function getCategorySlugParams(): Promise<
  { lang: Locale; slug: string }[]
> {
  const rows = await prisma.category.findMany({
    select: { slugAz: true, slugEn: true, slugRu: true },
    orderBy: [{ order: "asc" }, { id: "asc" }],
  });

  return rows.flatMap((row) =>
    LOCALES.map((lang) => ({ lang, slug: slugsOf(row)[lang] }))
  );
}

/**
 * Sitemap üçün — `lastModified` real `updatedAt` sahəsindən gəlir,
 * yollar isə hər dilin öz slug-ından (hreflang cütləri düzgün qurulsun deyə).
 */
export async function getCarSitemapRows() {
  const rows = await prisma.car.findMany({
    select: {
      slugAz: true,
      slugEn: true,
      slugRu: true,
      image: true,
      updatedAt: true,
    },
    orderBy: [{ order: "asc" }, { id: "asc" }],
  });

  return rows.map((row) => ({
    slugs: slugsOf(row),
    image: row.image,
    updatedAt: row.updatedAt,
  }));
}

export async function getBlogSitemapRows() {
  const rows = await prisma.blog.findMany({
    select: {
      slugAz: true,
      slugEn: true,
      slugRu: true,
      image: true,
      publishedAt: true,
      updatedAt: true,
    },
    orderBy: { publishedAt: "desc" },
  });

  return rows.map((row) => ({
    slugs: slugsOf(row),
    image: row.image,
    publishedAt: row.publishedAt,
    updatedAt: row.updatedAt,
  }));
}

export async function getCategorySitemapRows() {
  const rows = await prisma.category.findMany({
    select: { slugAz: true, slugEn: true, slugRu: true, updatedAt: true },
    orderBy: [{ order: "asc" }, { id: "asc" }],
  });

  return rows.map((row) => ({ slugs: slugsOf(row), updatedAt: row.updatedAt }));
}

/**
 * Statik səhifələrin `lastModified` dəyəri üçün real tarixlər.
 *
 * `new Date()` İSTİFADƏ EDİLMİR — hər build-də dəyişən lastmod Google-un
 * bu sahəyə etibarını itirməsinə səbəb olur. Bunun əvəzinə hər səhifənin
 * məzmununu təşkil edən cədvəllərin ən son `updatedAt` dəyəri götürülür.
 */
export async function getContentTimestamps() {
  const [car, blog, service, faq, category, company] = await Promise.all([
    prisma.car.aggregate({ _max: { updatedAt: true } }),
    prisma.blog.aggregate({ _max: { updatedAt: true } }),
    prisma.service.aggregate({ _max: { updatedAt: true } }),
    prisma.faq.aggregate({ _max: { updatedAt: true } }),
    prisma.category.aggregate({ _max: { updatedAt: true } }),
    prisma.companyInfo.findUnique({ where: { id: 1 }, select: { updatedAt: true } }),
  ]);

  const epoch = new Date(0);
  const cars = car._max.updatedAt ?? epoch;
  const blogs = blog._max.updatedAt ?? epoch;
  const services = service._max.updatedAt ?? epoch;
  const faqs = faq._max.updatedAt ?? epoch;
  const categories = category._max.updatedAt ?? epoch;
  const companyInfo = company?.updatedAt ?? epoch;

  const newest = (...dates: Date[]) =>
    dates.reduce((latest, date) => (date > latest ? date : latest), epoch);

  return {
    cars: newest(cars, categories),
    blogs,
    services,
    faqs,
    companyInfo,
    /** Bütün məzmun üzrə ən son dəyişiklik — ana səhifə üçün. */
    site: newest(cars, blogs, services, faqs, categories, companyInfo),
  };
}
