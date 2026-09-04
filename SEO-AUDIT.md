# SEO / GEO Audit — rent-car-demo

**Tarix:** 2026-09-04
**Faza:** 0 (yalnız audit — heç bir kod dəyişməyib)
**Əhatə:** `app/`, `lib/`, `middleware.ts`, `next.config.ts`, `prisma/`, `dictionaries/`

---

## 1. Xülasə

Texniki baza **gözlənildiyindən yaxşıdır**: `lib/seo.ts` + `lib/schema.ts` cütlüyü peşəkar
qurulub, hər ictimai səhifədə canonical + 3 dilli hreflang + x-default və ən azı bir
JSON-LD node var, CSP və şəkil host siyahısı bağlıdır, admin `noindex` ilə qorunur.

Əsas problem **texniki deyil, arxitekturaldır**: sayt iki ayrı məlumat dünyasında yaşayır.
İctimai səhifələr `app/data.ts` (9 avtomobil, 3 məqalə — statik TS massivi) oxuyur;
Prisma DB + admin panel isə ayrıca mövcuddur və ictimai tərəfə **heç yerdə** qoşulmayıb
(`lib/queries.ts` — 0 istifadə). Bu, tapşırıqdakı əsas qəbul kriteriyasını
("admin paneldən əlavə edilən avtomobil sitemap-da və schema-da görünür") indi **tam
pozur**.

GEO (AI mühərrikləri) tərəfi isə praktiki olaraq **sıfırdır**: nə AI crawler qaydası,
nə `llms.txt`, nə maşınoxunaqlı fakt bloku, nə cavab-öndə mətn var.

**Rəqəmlə:** 13 iddia edilən problemdən **11-i təsdiqləndi**, 1-i qismən, **1-i təkzib
olundu** (`.env` commit olunmayıb). Əlavə **17 problem** aşkarlandı — onlardan 3-ü
kritikdir (təsdiqlənməmiş biznes faktları, SQLite-ın Vercel-də yazıla bilməməsi,
kateqoriya filtrinin sınıq olması).

---

## 2. Tapşırıqdakı 13 problemin yoxlanışı

| # | İddia | Nəticə | Sübut |
|---|-------|--------|-------|
| 1 | İkili məlumat mənbəyi | **TƏSDİQ** | `app/data.ts`-i import edən 9 fayl: `sitemap.ts`, `[lang]/page.tsx`, `cars/page.tsx`, `cars/[id]/page.tsx`, `blog/page.tsx`, `blog/[id]/page.tsx`, `PopularCars.tsx`, `BlogPreview.tsx`, `CarsClient.tsx`. `lib/queries.ts`-i import edən ictimai fayl: **0**. |
| 2 | URL-lər rəqəm ID-lidir | **TƏSDİQ** | `app/[lang]/cars/[id]`, `app/[lang]/blog/[id]`. Prisma sxemində `slug` sahəsi yoxdur. |
| 3 | Şrift `subsets: ["latin"]` | **TƏSDİQ** | `app/[lang]/layout.tsx:29` — `Inter({ subsets: ["latin"] })`. `ə ğ ı ö ü ç ş` → latin-ext; rus mətni → cyrillic. Hər ikisi çatmır. |
| 4 | FAQ cavabları DOM-da yoxdur | **TƏSDİQ** | `Faq.tsx:54-70` — `AnimatePresence` içində `openIndex === index && ...`. İlkin HTML-də yalnız `openIndex = 0`, yəni **1 cavab**. Amma `faqSchema()` 4 sual-cavabın hamısını JSON-LD-yə yazır → schema ilə DOM uyğunsuzluğu. |
| 5 | AI crawler siyasəti yoxdur | **TƏSDİQ** | `app/robots.ts` — yalnız `*` və `Googlebot-Image` qaydası. GPTBot / OAI-SearchBot / ClaudeBot / PerplexityBot / Google-Extended / CCBot — heç biri yoxdur. `llms.txt` marşrutu yoxdur. |
| 6 | `sitemap.ts`-də `lastModified: now` | **TƏSDİQ** | `app/sitemap.ts:48` — `const now = new Date()`; 7 statik səhifə + 9 avtomobilin hamısı bu dəyəri alır. Yalnız bloq qeydləri real tarixdən gəlir. |
| 7 | Manifest / icon dəsti yoxdur | **TƏSDİQ** | `app/` içində yalnız `favicon.ico`. `icon.svg`, `apple-icon.png`, `manifest.webmanifest` — yoxdur. `viewport.themeColor` var (`#020202`). |
| 8 | Statik OG şəkli | **TƏSDİQ (qismən yumşaq)** | Bütün statik səhifələr `OG_IMAGE.url = /og-image.jpg`. İstisna: avtomobil/bloq səhifələri `openGraphFor({ image })` ilə məzmun şəklini verir. `opengraph-image.tsx` (next/og) yoxdur. |
| 9 | E-E-A-T sıfır | **TƏSDİQ** | `articleSchema()` → `author: { "@id": ORGANIZATION_ID }` (Person yoxdur). `Review`/`AggregateRating` yoxdur — **bu düzgündür**, real rəy yoxdur, uydurma əlavə edilməyib. `SOCIAL_PROFILES = []` → `sameAs` node-u render olunmur. |
| 10 | Yüksək niyyətli landing səhifələr yoxdur | **TƏSDİQ** | Mövcud marşrutlar: `/`, `/cars`, `/cars/[id]`, `/blog`, `/blog/[id]`, `/services`, `/about`, `/contact`, `/terms`. `/faq`, `/qiymetler`, kateqoriya və xidmət landing-ləri — yoxdur. Kateqoriya filtri yalnız `useState`-dədir, URL yaratmır. |
| 11 | Xarici şəkil asılılığı | **TƏSDİQ** | 9 avtomobilin **9-u** `www.pngmart.com`-dan; 3 bloq şəkli + `AboutClient` şəkli `images.unsplash.com`-dan. `public/`-də yalnız `hero-bg.jpg`, `hero-car.png`, `hero-car2.png`, `video-bg.jpg`, `og-image.jpg`. |
| 12 | Ana səhifədə `<h1>` `motion.h1`-dir | **QİSMƏN** | `Hero.tsx:55` və `AboutClient.tsx:17` — `motion.h1`. **SEO üçün problem deyil**: framer-motion DOM-a real `<h1>` yazır, mətn ilkin HTML-dədir. **CWV üçün problemdir**: element `opacity: 0` ilə başlayır, LCP hidratasiyaya qədər gecikir. Heading iyerarxiyası ümumən sağlamdır (aşağıdakı cədvəl). |
| 13 | `.env` repoda commit olunub | **TƏKZİB** | `git ls-files \| grep env` → boş. `git log --all -- .env*` → boş. `.gitignore:29` — `.env*` artıq var. Fayllar yalnız iş qovluğunda mövcuddur. **Təhlükəsizlik problemi yoxdur, tarixçə təmizləməyə ehtiyac yoxdur.** |

### 12-ci maddə üzrə heading iyerarxiyası (tam yoxlama)

| Səhifə | `<h1>` sayı | Qeyd |
|--------|-------------|------|
| `/[lang]` | 1 (`Hero` `motion.h1`) | OK — h1→h2 (HowItWorks, PopularCars, Features, BlogPreview, Faq) → h3. Atlama yoxdur. |
| `/[lang]/cars` | 1 (`CarsClient:59`) | Kart başlıqları `<h2>` — 9+ h2 var, bölmə başlığı yoxdur. Semantik cəhətdən `<h3>` daha düzgün olardı. |
| `/[lang]/cars/[id]` | 1 (`CarDetailsClient:59`) | Səhifədə **başqa heç bir başlıq yoxdur** — h2/h3 yoxdur, struktur yastıdır. |
| `/[lang]/blog` | 1 | OK |
| `/[lang]/blog/[id]` | 1 | OK — h1 → sidebar h2 → h3. Məqalə mətni içindəki başlıqlar HTML-dən gəlir (nəzarətsiz). |
| `/[lang]/services` | 1 (`sr-only`) | Düzgün həll. |
| `/[lang]/about` | 1 (`motion.h1`) | OK |
| `/[lang]/contact` | 1 | OK |
| `/[lang]/terms` | 1 | OK |
| `not-found` | 1 | `<main>` yoxdur (`<div>`), mətn yalnız Azərbaycanca. |

---

## 3. Əlavə aşkarlanan problemlər (№14–30)

| # | Problem | Fayl / sübut |
|---|---------|--------------|
| 14 | **Təsdiqlənməmiş biznes faktları artıq metadata və JSON-LD-dədir.** `lib/seo.ts`-də hər 3 dilin `siteDescription` / `home.description` / `businessDescription` mətnlərində: «tam KASKO sığorta», «depozitsiz icarə», «aeroporta pulsuz çatdırılma», «gündəlik 400₼-dan», «24/7 dəstək». `about.title` = «5 İldən Artıq», `about.description` = «1000+ məmnun müştəri, 50+ avtomobil». `AboutClient.tsx:32-34` bu rəqəmləri **hardcode** göstərir. Bunlar `organizationSchema().description`-a düşür → **AI mühərrikləri bu faktları sitat gətirəcək**. Hamısı təsdiqlənməlidir. | `lib/seo.ts:341,357,378,438,441`, `AboutClient.tsx:32-34`, `dictionaries/*.json` |
| 15 | **Prisma SQLite Vercel-də yazıla bilməz.** `DATABASE_URL=file:./dev.db`. Vercel serverless FS read-only-dir (`/tmp` istisna, o da efemer). Prod-da admin panelin yazı əməliyyatı **işləməyəcək**, FAZA 1-in bütün nəticəsi (dinamik sitemap, DB-dən schema, `llms.txt`) prod-da donmuş qalacaq. Memarlıq blokeri. | `.env`, `prisma/schema.prisma:12` |
| 16 | **Kateqoriya filtri sınıqdır — 3 avtomobil əlçatmazdır.** `CarsClient.tsx:17-20` düymələri: `SUV CLASS, SPORT CLASS, BUSINESS SPORT, ULTRA LUXURY, BUSINESS CLASS, SUPERCAR`. `data.ts`-də isə əlavə olaraq `SUPER SUV`, `LUXURY SPORT`, `PREMIUM SUV` var — bu 3 avtomobilə heç bir filtr düyməsi ilə çatmaq olmur. DB-dəki kateqoriya adları isə tamamilə fərqlidir (`SUV`, `Sport`, `Biznes`, `Super SUV`, `Ultra Lüks`, `Superkar`) → FAZA 1-də filtr yenidən qurulmalıdır. | `CarsClient.tsx:17`, `data.ts`, `prisma/seed.mjs:7` |
| 17 | **`any` artıq 7 yerdə var** (tapşırığın 3.4 qaydası). `dict: any` — `AboutClient`, `BlogPreview`, `CarsClient`, `ContactClient`, `PopularCars`; `car: any` + `dict: any` — `CarDetailsClient`. `tsc --noEmit` keçir, çünki `any` xəta deyil. | `app/components/*.tsx` |
| 18 | **Ölü komponentlər:** `Testimonials.tsx` və `Brands.tsx` heç bir səhifədən import olunmur. `dictionaries/*.json`-da 5 uydurma rəy (`testimonials.items`) saxlanılır, amma **render olunmur** — yaxşı ki belədir (saxta `Review` schema-sı riski yoxdur). Qərar lazımdır: silinsin, yoxsa real rəylərlə doldurulub istifadə edilsin. | `app/components/Testimonials.tsx`, `Brands.tsx` |
| 19 | **`?brand=` / `?category=` / `?price=` parametrli URL-lər üçün məqsədli canonical/`noindex` yoxdur.** `websiteSchema()` `SearchAction`-u məhz `?brand={term}`-ə yönəldir, yəni Google bu URL-ləri kəşf edəcək. `/cars` səhifəsində `alternates.canonical` statikdir (`/cars`) — bu təsadüfən düzgündür, amma `robots: noindex, follow` qoyulmayıb. | `lib/schema.ts:150`, `cars/page.tsx:29` |
| 20 | **`CarDetailsClient` LCP şəkli üçün xam `<img>` işlədir** (next/image yox) — AVIF/WebP çevrilmə, `srcset`, ölçü optimallaşdırması yoxdur; `width`/`height` verilmədiyi üçün CLS riski. Koddakı şərh bunu şüurlu qərar kimi izah edir, amma nəticə optimallaşdırılmamış xarici PNG-dir. | `CarDetailsClient.tsx:46-53` |
| 21 | **Footer sosial linkləri ölüdür:** Instagram və LinkedIn `href="#"`. Həm istifadəçi üçün sınıq, həm də `sameAs` üçün mənbə yoxdur. | `Footer.tsx:49,52` |
| 22 | **`<header>` landmark və "skip to content" linki yoxdur.** `Navbar` birbaşa `<nav>` qaytarır; `<header>` heç bir səhifədə yoxdur. | `Navbar.tsx:97` |
| 23 | **`SmoothScroll` rAF döngəsi dayandırılmır** — `lenis.destroy()` çağırılır, amma `requestAnimationFrame(raf)` zənciri ləğv edilmir (`cancelAnimationFrame` yoxdur) → hər naviqasiyada yeni sonsuz döngə. INP və batareyaya təsir edir. Həmçinin `prefers-reduced-motion` yoxlaması heç yerdə yoxdur (nə burada, nə `globals.css`-də, nə framer-motion-da). | `SmoothScroll.tsx:24-32`, `globals.css` |
| 24 | **3 dil paritetinin pozulduğu yerlər.** `blog/[id]/page.tsx`-də inline ikili şərtlər: «Premium avtomobillərimizlə…» : «Make your trip unforgettable…» (**ru yoxdur** → rus istifadəçi ingilis mətn görür), «Kataloqa Keç» : «View Catalog» (ru yoxdur). Həmçinin «Oxumağa davam et / Read more / Читать далее» kimi UI mətnləri `dictionaries`-də deyil, koda hardcode edilib. | `blog/[id]/page.tsx:230,239`, `blog/page.tsx:141` |
| 25 | **`5 min read` hardcoded və tərcüməsizdir** — bütün məqalələr üçün eyni, hesablanmır. | `blog/[id]/page.tsx:167` |
| 26 | **`generateStaticParams()` DB-ni bilmir.** Həm `cars/[id]`, həm `blog/[id]` `data.ts`-dən param üretir → DB-yə əlavə olunan yazı üçün statik səhifə yaranmır və `cars.find()` onu tapmadığı üçün səhifə **404 verir**. | `cars/[id]/page.tsx:33`, `blog/[id]/page.tsx:35` |
| 27 | **`robots.ts` və `sitemap.ts` `force-static`-dir** — DB dəyişikliyi yeni build olmadan əks olunmur. FAZA 1/3-də `revalidate`-ə keçirilməlidir. | `robots.ts:11`, `sitemap.ts:19` |
| 28 | **Verification meta-ları yoxdur** (`metadata.verification`), env dəyişənləri hazırlanmayıb: `GOOGLE_SITE_VERIFICATION`, `YANDEX_VERIFICATION`. IndexNow inteqrasiyası da yoxdur. | `app/[lang]/layout.tsx` |
| 29 | **`carProductSchema` sahələri natamamdır:** `vehicleTransmission`, `numberOfDoors`, `bodyType`, `driveWheelConfiguration`, `mileageFromOdometer` yoxdur — **mənbə məlumat da yoxdur**, Prisma `Car` modelində bu sütunlar mövcud deyil. `itemCondition: UsedCondition` icarə üçün mübahisəlidir. `offers.price` sətirdən regexlə çıxarılır (`numeric()`), tipli sahə deyil. Həftəlik/aylıq tarif nə DB-də, nə schema-da var. | `lib/schema.ts:238-330`, `prisma/schema.prisma:31` |
| 30 | **`not-found.tsx` dil-agnostik deyil** — mətn yalnız Azərbaycanca, `<main>` yoxdur, `/en/...` altında da azərbaycanca 404 göstərir. | `app/[lang]/not-found.tsx` |

### FAZA 1-də aşkarlanan əlavə problem

| # | Problem | Fayl / sübut |
|---|---------|--------------|
| 31 | **`/cars` kataloqu JS-siz HTML-də TAM GÖRÜNMÜR — №4-dən də ağır.** `CarsClient` `useSearchParams()` işlədir və `<Suspense>` içindədir; Next.js statik prerender zamanı belə komponent üçün **yalnız fallback-i** (`Loading...`) HTML-ə yazır. Avtomobillərin adı, qiyməti və kateqoriyası HTML-də yalnız RSC payload-ının içində, `self.__next_f.push(...)` skriptində **escape edilmiş JSON** kimi mövcuddur — markup kimi YOX. Yoxlanış: `curl -s localhost:3000/az/cars \| grep -c "Loading..."` → 1, `aria-pressed` düymələri → 0. JavaScript icra etməyən AI crawler-lər (GPTBot, CCBot, PerplexityBot-un bir hissəsi) kataloqu boş görür. **Bu, FAZA 1-də yaranmayıb — köhnə kodda da eyni idi.** Düzgün həll: kart şəbəkəsini server komponentində render etmək, client-ə yalnız filtri (CSS ilə gizlətmə) buraxmaq. **FAZA 5.4-ə saxınılıb**, çünki FAZA 2 (slug + `/cars/kateqoriya/[slug]`) kataloqun marşrut strukturunu onsuz da dəyişəcək — refaktor bir dəfə edilməlidir. | `app/components/CarsClient.tsx` |

### FAZA 2-də aşkarlanan əlavə problem

| # | Problem | Fayl / sübut |
|---|---------|--------------|
| 32 | **Dil dəyişdirici slug-ları bilmirdi.** `Navbar`-dakı `localeHref()` sadəcə URL-in ilk seqmentini əvəzləyirdi (`/az/blog/x` → `/en/blog/x`). Rəqəm ID-ləri ilə bu işləyirdi, amma dilə görə fərqli slug-larla hər dil dəyişimə **əlavə 301 yönləndirmə** yaradırdı (istifadəçi üçün gecikmə, crawler üçün artıq sorğu). Düzəldildi: detal səhifələri `Navbar`-a dəqiq yol xəritəsi ötürür. Nəticə: yoxlanılan təkrarsız daxili link 133 → 79. | `app/components/Navbar.tsx` |

### FAZA 3-də aşkarlanan əlavə problemlər

| # | Problem | Fayl / sübut |
|---|---------|--------------|
| 33 | **`next/og` azərbaycan və kiril qliflərini render edə bilmir.** Satori-nin default şrifti (`noto-sans-v27-latin-regular.ttf`) YALNIZ latın əhatəsini saxlayır — `ə ğ ı İ ş` və bütün kiril boş kvadrat kimi çıxırdı. Həll: `public/fonts/` içinə Noto Sans TTF (Regular + Bold, OFL) yazıldı — build şəbəkədən asılı olmur. **Əlavə tapıntı:** Noto Sans manat işarəsini (₼, U+20BC) da saxlamır — OG şəkillərində avtomatik "AZN" yazılır (`ogText()`), saytda ₼ olduğu kimi qalır. | `lib/og.tsx`, `public/fonts/` |
| 34 | **`generateMetadata`-dakı `openGraph.images` dinamik OG şəklini bloklayır.** Next fayl əsaslı `opengraph-image.tsx` marşrutunu YALNIZ metadata obyektində `images` olmadıqda əlavə edir. Ǝvvəlki kodda `openGraphFor()` həmişə `images` yazırdı, ona görə yeni marşrutlar 404 kimi görünürdü və `og:image` yenə xarici PNG-yə işarə edirdi. Həll: `image: null` variantı. | `lib/seo.ts` |
| 35 | **Filtr URL-lərini robots.txt-də bloklamaq SƎHV olardı.** Tapşırıq `Disallow: /*?*sort=` tələb edirdi, lakin həmin ünvanlar artıq `noindex, follow` başlığı ilə cavab verir. İkisi birlikdə zərərlidir: robots.txt bloku crawler-in səhifəni çəkməsinə mane olur və `noindex` HİÇ VAXT GÖRÜNMÜR — Google belə URL-ləri məzmunsuz şəkildə yenə indeksləyə bilər. Yalnız `noindex` saxlanıldı, səbəb kodda izah edilib. | `app/robots.ts`, `middleware.ts` |
| 36 | **Sitemap bölünməsi (`generateSitemaps`) TƎTBİQ EDİLMƎDİ.** Google limiti 50 000 URL-dir; sayt hazırda 75 URL saxlayır. Bölmə `/sitemap.xml`-i `/sitemap/0.xml`-ə çevirir və GSC-yə göndərməni mürəkkəbləşdirir — fayda vermir. Ǝvvəzinə `SITEMAP_URL_LIMIT` yoxlaması əlavə edilib: limitə yaxınlaşanda build AÇIQ XƎTA verir və nə etmək lazım olduğunu yazır. | `app/sitemap.ts` |

---

## 4. Mövcud vəziyyət: schema əhatə cədvəli

Layout səviyyəsində **hər səhifədə** var: `AutoRental + LocalBusiness + Organization` və
`WebSite` + `SearchAction` (`app/[lang]/layout.tsx:126`).

| Marşrut | title/desc | canonical | hreflang + x-default | Səhifəyə xas JSON-LD | Çatışmayan |
|---------|-----------|-----------|----------------------|----------------------|------------|
| `/[lang]` | var (`copy.home`) | var | var | `WebPage`, `ItemList` (4 avtomobil), `ItemList/Service` (4), `FAQPage` (4 sual) | `BreadcrumbList` yoxdur; `speakable` yoxdur; FAQ mənbəyi DB deyil, `dictionaries` |
| `/[lang]/cars` | var | var | var | `CollectionPage`, `BreadcrumbList`, `ItemList` (9) | Görünən breadcrumb UI yoxdur; filtr URL-ləri üçün `robots` direktivi yoxdur |
| `/[lang]/cars/[id]` | var (dinamik) | var | var | `ItemPage`, `BreadcrumbList`, `Product + Car` + `Offer` | `Vehicle` sahələri natamam (№29); oxşar avtomobil bloku yoxdur; fakt `<dl>` bloku yoxdur |
| `/[lang]/blog` | var | var | var | `CollectionPage`, `BreadcrumbList`, `Blog` | — |
| `/[lang]/blog/[id]` | var (dinamik) | var | var | `ItemPage`, `BreadcrumbList`, `BlogPosting` | `author` = Organization (Person yox) → E-E-A-T zəif |
| `/[lang]/services` | var | var | var | `CollectionPage`, `BreadcrumbList`, `ItemList/Service` | Ayrı-ayrı `Service` node-ları yoxdur; `offers` yoxdur; mənbə `dictionaries`, DB deyil |
| `/[lang]/about` | var | var | var | `AboutPage` (+`mainEntity`), `BreadcrumbList` | — |
| `/[lang]/contact` | var | var | var | `ContactPage` (+`mainEntity`), `BreadcrumbList` | — |
| `/[lang]/terms` | var | var | var | `WebPage`, `BreadcrumbList` | — |
| `not-found` | var (`noindex`) | yox | yox | yox | Dil dəstəyi, `<main>` |
| `/robots.txt` | — | — | — | — | AI crawler qaydaları, parametrli URL bloku |
| `/sitemap.xml` | — | — | var (alternates) | — | DB mənbəyi, real `lastmod`, şəkil sitemap |
| `/llms.txt` | **mövcud deyil** | | | | Tam |
| `/manifest.webmanifest` | **mövcud deyil** | | | | Tam |
| `/faq`, `/qiymetler`, kateqoriya və xidmət landing-ləri | **mövcud deyil** | | | | Tam |

**Nəticə:** ənənəvi SEO əhatəsi ≈ **75%**, GEO əhatəsi ≈ **5%**.

---

## 5. Prioritet matrisi

Təsir: axtarış/AI görünürlüyünə faktiki təsir. Çətinlik: iş həcmi + risk.

### P0 — dərhal

| # | Problem | Təsir | Çətinlik | Faza |
|---|---------|-------|----------|------|
| 1 | İkili məlumat mənbəyi (data.ts ↔ Prisma) | Yüksək | Yüksək | 1 |
| 26 | `generateStaticParams` DB-ni bilmir → yeni yazı 404 | Yüksək | Orta | 1 |
| 27 | `sitemap`/`robots` `force-static` | Yüksək | Aşağı | 1, 3 |
| 6 | `lastModified: now` | Yüksək | Aşağı | 1 |
| 5 | AI crawler qaydaları yoxdur | Yüksək | Aşağı | 5 |
| 4 | FAQ cavabları DOM-da yoxdur | Yüksək | Aşağı | 5 |
| 14 | Təsdiqlənməmiş biznes faktları | Yüksək | Aşağı (cavab lazımdır) | 0 → sual |
| 15 | SQLite prod-da yazıla bilmir | Yüksək | Orta (qərar lazımdır) | 0 → sual |

### P1 — sonra

| # | Problem | Təsir | Çətinlik | Faza |
|---|---------|-------|----------|------|
| 2 | Slug URL-lər + 301 redirect | Yüksək | Yüksək | 2 |
| 10 | Landing səhifələr (`/faq`, kateqoriya, xidmətlər, qiymətlər) | Yüksək | Yüksək | 6 |
| — | `llms.txt` / `llms-full.txt` | Yüksək | Orta | 5 |
| — | Cavab-öndə mətn + fakt cədvəlləri + `<dl>` blokları | Yüksək | Orta | 5 |
| 3 | Şrift subsets (latin-ext + cyrillic) | Orta | Aşağı | 3 |
| 16 | Sınıq kateqoriya filtri | Orta | Aşağı | 1 |
| 19 | Parametrli URL canonical/noindex | Orta | Aşağı | 2, 3 |
| 9 | E-E-A-T: `author` Person, `sameAs` | Orta | Aşağı (məlumat lazımdır) | 4 |

### P2 — davamlı yaxşılaşma

| # | Problem | Təsir | Çətinlik | Faza |
|---|---------|-------|----------|------|
| 7 | Manifest / icon dəsti | Orta | Aşağı | 3 |
| 8 | Dinamik OG şəkilləri | Orta | Orta | 3 |
| 11 | Xarici şəkil asılılığı (pngmart/unsplash) | Orta | Orta | 7 |
| 12, 20 | LCP: `motion.h1`, xam `<img>` | Orta | Orta | 7 |
| 29 | `Vehicle` sahələri (DB sütunları da lazımdır) | Orta | Orta | 2, 4 |
| 23 | rAF sızması + `prefers-reduced-motion` | Orta | Aşağı | 7 |
| 17 | `any` təmizliyi | Aşağı | Aşağı | 1 |
| 22 | `<header>` + skip link | Aşağı | Aşağı | 8 |
| 24, 25, 30 | Dil pariteti, `5 min read`, 404 dili | Aşağı | Aşağı | 8 |
| 21 | Ölü sosial linklər | Aşağı | Aşağı | 4 |
| 18 | Ölü komponentlər (`Testimonials`, `Brands`) | Aşağı | Aşağı | 6 |
| 28 | Verification meta + IndexNow | Aşağı | Aşağı | 3 |

---

## 6. Baza ölçmə (əvvəl/sonra müqayisəsi üçün)

FAZA 7-də eyni cədvəl yenidən alınıb müqayisə ediləcək.

Ölçmə şəraiti: `npm install` + `npx prisma generate` + `npx tsc --noEmit` + `npm run build`
(Next.js 16.0.7, 2026-09-04).

| Metrika | Baza (FAZA 0) |
|---------|---------------|
| `npx tsc --noEmit` | **təmiz keçir** (exit 0) |
| `npm run build` | **uğurlu** — «Compiled successfully in 5.5s» |
| Generasiya olunan statik səhifə | **63** (3 dil × 7 statik + 3×9 avtomobil + 3×3 bloq + `/admin/login`, `/robots.txt`, `/sitemap.xml`) |
| Dinamik (ƒ) marşrut | **17** — hamısı `/admin` |
| İctimai səhifədə orta JSON-LD node sayı | **4.4** |
| Xarici hostdan gələn şəkil | **13** (9 pngmart + 4 unsplash) |
| `any` sayı | **7** |
| AI crawler qaydası | **0** |
| İndekslənən landing səhifə | **0** |
| DB-dən oxuyan ictimai səhifə | **0 / 9** |
| `llms.txt` / manifest / icon dəsti | **yoxdur** |

### DB-nin faktiki vəziyyəti (`prisma/dev.db`)

Baza **seed edilib** və `app/data.ts` ilə eyni demo məzmunu saxlayır:
`Car` 9, `Category` 6, `Blog` 3, `Service` 4, `Faq` 4, `CompanyInfo` 1.

Diqqət — **№14-ə əlavə sübut:** `CompanyInfo` sətrində `yearsExperience: 5`,
`happyClients: 1200`, `totalCars: 45`. Sayt isə `AboutClient.tsx`-də «5+ / 1000+ / 50+»
göstərir və `lib/seo.ts` meta-təsvirində «1000+ müştəri, 50+ avtomobil» yazır. Yəni **üç
fərqli mənbədə üç fərqli rəqəm** var və heç biri təsdiqlənməyib.
`facebook: "https://facebook.com/"`, `instagram: "https://instagram.com/"` — profil
yolu olmayan boş kök URL-lərdir, `sameAs` üçün yararsızdır.

---

## 7. Blokerlər — cavab gözlənilir

Bu suallara cavab almadan uydurma dəyər yazılmayacaq. FAZA 1 (məlumat mənbəyi) bu
cavabların çoxundan asılı deyil və paralel başlana bilər — istisna №15 (baza qərarı).

1. **Real domen** — `NEXT_PUBLIC_SITE_URL` indi placeholder (`rentcarbaku.az`).
2. **Real telefon / WhatsApp / e-poçt** — `+994 50 123 45 67` və `whatsapp: 994500000000` açıq-aşkar test dəyəridir.
3. **Real ofis ünvanı və koordinatlar** — Port Baku Towers, `40.3771908, 49.8517578` təsdiqlənsinmi?
4. **Real sosial profillər** — `SOCIAL_PROFILES = []`, Footer-də `href="#"`. Instagram / Facebook / TikTok / YouTube / Google Business Profile.
5. **Real biznes faktları** (bax №14 — bunlar artıq mətndədir və təcili təsdiq tələb edir):
   - Neçə ildir fəaliyyət? (indi «5+»)
   - Avtopark sayı? (indi «50+»)
   - Müştəri sayı? (indi «1000+»)
   - Depozit siyasəti — həqiqətənmi «depozitsiz»?
   - Sığorta — həqiqətənmi «tam KASKO» hər avtomobildə?
   - Aeroporta çatdırılma — həqiqətənmi pulsuz? Hansı zonaya?
   - Minimum sürücü yaşı və minimum sürücülük stajı?
   - Gündəlik yürüş limiti (km)?
   - Ən aşağı gündəlik tarif (indi «400₼-dan»; `data.ts`-də ən ucuz avtomobil 400₼)?
   - Həftəlik / aylıq tarif varmı? (FAZA 4-də `priceSpecification` üçün lazımdır)
6. **Real rəylər varmı?** Mənbə (Google Business Profile / TripAdvisor)? — Yoxdursa `Review`/`AggregateRating` əlavə edilməyəcək. Mövcud `dictionaries.testimonials` 5 uydurma rəydir və hazırda render olunmur.
7. **Bloq müəllifi** — E-E-A-T üçün real ad, vəzifə, (varsa) profil URL-i.
8. **GPTBot və CCBot-a icazə verilsinmi?**
   - `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended` → ChatGPT/Claude/Perplexity cavablarında **görünmək** üçün icazə vermək lazımdır: bunlar sitat gətirir və link verir.
   - `GPTBot` və `CCBot` → əsasən **model təlimi** üçün məzmun toplayır, sitat/trafik qaytarmır. Bağlamaq qısamüddətli trafik itkisi vermir, amma uzunmüddətli «model bu brendi tanısın» effektini azaldır.
   - **Tövsiyə:** hər ikisinə icazə ver. Kiçik yerli biznes üçün brend tanınması itkidən üstündür; saytda həssas məlumat yoxdur.
9. **Prisma SQLite prod-da qalacaq, yoxsa Postgres-ə keçəcək?** (bax №15)
   - **(a) Postgres-ə keç** (Vercel Postgres / Neon / Supabase) — admin panel prod-da tam işləyir, ISR + `revalidatePath` düzgün işləyir. **Tövsiyə budur.**
   - **(b) Turso / libSQL** — SQLite sintaksisi qalır, şəbəkə üzərindən yazılır.
   - **(c) SQLite build-time read-only qalsın** — admin yalnız lokalda işləyir, hər dəyişiklik üçün redeploy lazımdır. Bu halda dinamik sitemap/`llms.txt` mənasını itirir.

---

## 8. FAZA 0 nəticəsi

- Kod **dəyişmədi** — yalnız bu fayl yaradıldı.
- 13 iddiadan **11 təsdiq, 1 qismən, 1 təkzib**.
- **17 əlavə problem** sənədləşdirildi (№14–30).
- Prioritet matrisi və schema əhatə cədvəli quruldu.
- 9 bloker sual verildi; 2-si (№14 təsdiqlənməmiş faktlar, №15 SQLite/prod) memarlıq səviyyəsində kritikdir.
