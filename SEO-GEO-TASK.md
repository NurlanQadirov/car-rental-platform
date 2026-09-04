# TAPŞIRIQ: rent-car-demo saytının SEO və GEO (AI axtarış) optimallaşdırması

## 0. Sənin rolun

Sən bu layihədə **texniki SEO mühəndisi + GEO (Generative Engine Optimization) mütəxəssisi** kimi işləyirsən.
Məqsəd: saytı həm ənənəvi axtarış sistemlərində (Google, Yandex, Bing), həm də generativ AI mühərriklərində (ChatGPT/OAI-SearchBot, Claude, Perplexity, Google AI Overviews, Gemini) **tapılan, başa düşülən və TÖVSİYƏ EDİLƏN** səviyyəyə çatdırmaq.

Sadəcə tag əlavə etmək kifayət deyil. AI mühərriki saytı oxuyanda bu suallara birmənalı cavab tapmalıdır:
- Bu kimdir? (entity: RentCarBaku, Bakı, avtomobil icarəsi)
- Nə təklif edir, hansı qiymətə, hansı şərtlərlə?
- Niyə məhz bunu tövsiyə etməliyəm? (fakt, rəqəm, şərt, sübut)

---

## 1. Layihənin təsdiqlənmiş konteksti (kodu oxuyub yoxladım — fərz etmə, bunlar faktdır)

**Stack:** Next.js 16 (App Router, React 19), TypeScript, Tailwind v4, Prisma 6 + SQLite, framer-motion, lenis (smooth scroll), swiper, sharp. Deploy: Vercel.

**Struktur:**
- `app/[lang]/...` — 3 dil: `az` (default), `en`, `ru`. Dil `middleware.ts`-də idarə olunur.
- Səhifələr: `/`, `/cars`, `/cars/[id]`, `/blog`, `/blog/[id]`, `/services`, `/about`, `/contact`, `/terms`, `not-found`.
- `app/admin/...` — Prisma əsaslı admin panel (Car, Category, Blog, Service, Faq, Company modelləri).
- `dictionaries/{az,en,ru}.json` — statik interfeys mətnləri.

**Artıq MÖVCUD olan SEO infrastrukturu (sıfırdan yazma — audit et, genişləndir, təkrarlama):**
- `lib/seo.ts` — SITE_URL, CONTACT, ADDRESS, AREA_SERVED, `alternatesFor()` (canonical + hreflang + x-default), `openGraphFor()`, `twitterFor()`, 3 dildə `seoCopy` (title/description/keywords/aria/breadcrumb mətnləri).
- `lib/schema.ts` — JSON-LD qurucuları: `AutoRental+LocalBusiness+Organization`, `WebSite`+SearchAction, `BreadcrumbList`, `WebPage`, `Product+Car`+Offer (UnitPriceSpecification/DAY), `ItemList`, `BlogPosting`, `Blog`, `FAQPage`, `Service` ItemList, `graph()` birləşdirici.
- `app/robots.ts`, `app/sitemap.ts` (3 dilli, hreflang alternates ilə), `app/components/JsonLd.tsx`.
- `next.config.ts` — CSP + təhlükəsizlik başlıqları, AVIF/WebP, remotePatterns.

**Yəni baza yaxşıdır. Sənin işin — bazanı auditə çəkmək və AŞAĞIDAKI REAL BOŞLUQLARI bağlamaqdır.**

---

## 2. Auditdə aşkarlanmış konkret problemlər (bunlar başlanğıc nöqtəndir, tam siyahı deyil)

| # | Problem | Təsir |
|---|---------|-------|
| 1 | **İkili məlumat mənbəyi:** ictimai səhifələr (`app/[lang]/cars`, `blog`, `page.tsx`, `sitemap.ts`) hələ də statik `app/data.ts`-dən oxuyur, halbuki Prisma DB + admin panel var. `lib/queries.ts` ictimai tərəfdə heç yerdə istifadə olunmur. | Admin paneldən əlavə edilən avtomobil/məqalə nə sitemap-a, nə də schema-ya düşür. İndeksləşmə ölüdür. |
| 2 | **URL-lər rəqəm ID-lidir:** `/cars/1`, `/blog/3`. Slug yoxdur. | Açar söz siqnalı sıfır. AI-lar URL-dən konteksti oxuya bilmir. |
| 3 | **Şrift `subsets: ["latin"]`** — Azərbaycan hərfləri (`ə, ğ, ı, ö, ü, ç, ş`) `latin-ext`-dədir. | Fallback şriftə keçid → CLS, yanlış qlif render. |
| 4 | **FAQ cavabları DOM-da yoxdur:** `Faq.tsx`-də `AnimatePresence` ilə yalnız açıq element mount olunur. | Crawler və AI yalnız 1 cavabı görür. FAQPage schema ilə HTML uyğunsuzluğu = struktur data riski. |
| 5 | **AI crawler siyasəti yoxdur:** `robots.ts`-də GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot üçün heç bir qayda yoxdur. `llms.txt` yoxdur. | GEO üçün ən kritik boşluq. |
| 6 | **`sitemap.ts`-də `lastModified: now`** — hər build-də dəyişir. | Google "lastmod"-a etibar etməyi dayandırır. |
| 7 | **Manifest, icon dəsti yoxdur** — yalnız `favicon.ico`. `apple-icon`, `icon.svg`, `manifest.webmanifest` yoxdur. | Brend/PWA siqnalları. |
| 8 | **Statik OG şəkli** — bütün səhifələr eyni `/og-image.jpg`. Səhifəyə xas `opengraph-image` yoxdur. | Sosial/AI paylaşımda zəif CTR. |
| 9 | **E-E-A-T sıfır:** bloq müəllifi yoxdur (`author: Organization`), rəylərin schema-sı yoxdur, kommersiya səhifələrində sübut/fakt yoxdur. | AI "kimə etibar edim?" sualına cavab tapmır. |
| 10 | **Yüksək niyyətli landing səhifələr yoxdur:** `/cars/suv`, `/aeroport-transfer`, `/surucu-ile-icare`, `/toy-avtomobili`, `/uzunmuddetli-icare`, `/faq` — heç biri yoxdur. Kateqoriya filtrləri yalnız client-side state-dədir, indekslənən URL yaratmır. | Long-tail trafikin 70%-i itir. |
| 11 | **Xarici şəkil asılılığı:** avtomobil şəkilləri `pngmart.com`-dan gəlir. | LCP riski, host itsə sayt "şəkilsiz" qalır, şəkil SEO yoxdur. |
| 12 | **Ana səhifədə `<h1>` `motion.h1`-dir** — heading iyerarxiyasını və hər səhifədə tək H1 qaydasını uçtan-uca yoxlamaq lazımdır. | Semantik struktur. |
| 13 | **`.env` və `.env.backup-preaudit` repoda commit olunub.** | Təhlükəsizlik — dərhal bildir. |

---

## 3. TOXUNULMAZ QAYDALAR (pozma)

1. **Vizual dizaynı DƏYİŞMƏ.** Rəng, layout, animasiya, boşluq, komponent görünüşü eyni qalmalıdır. Yeganə istisna: heading/semantik teq dəyişikliyi və yeni yaradılan səhifələr (onlar da mövcud dizayn dilinə uyğun olmalıdır).
2. **UYDURMA MƏLUMAT YAZMA.** Saxta rəy, saxta reytinq (`aggregateRating`), saxta müştəri sayı, saxta sertifikat — QƏTİYYƏN. Bu, həm Google struktur data cəzası, həm də AI tərəfindən etibarsızlıq siqnalıdır. Real məlumat yoxdursa — mənə sual ver, boş saxla.
3. **Üç dilin hamısı bərabər səviyyədə** olmalıdır (az/en/ru). Bir dildə mətn əlavə edib digərlərini boş qoyma.
4. **`any` istifadə etmə.** TypeScript strict qalmalıdır. Hər fazadan sonra `npx tsc --noEmit` və `npm run build` təmiz keçməlidir.
5. **Mövcud faylları təkrarlama.** Yeni `lib/seo2.ts` yaratma — mövcud `lib/seo.ts` / `lib/schema.ts` faylını genişləndir.
6. **CSP-ni sındırma.** Yeni xarici domen (analitika, şrift, CDN) əlavə edirsənsə, `next.config.ts`-dəki `img-src`/`script-src`/`connect-src` və `remotePatterns` sinxron yenilənməlidir.
7. **Hər dəyişiklik geri qaytarıla bilən olmalıdır** — hər faza ayrıca commit.

---

## 4. İŞ METODU

Fazaları **ardıcıl** icra et. Hər fazanın sonunda:
```bash
npx tsc --noEmit && npm run build
```
uğurlu olmalıdır, sonra `git commit -m "seo(faza-N): ..."`.

Hər fazadan sonra qısa hesabat ver: **nə dəyişdi / niyə / hansı fayllar / nə yoxlamaq lazımdır**.
Bir fazada bloklanırsan (məlumat çatmır) — dayanma, digərinə keç və blokerləri sonda siyahıla.

---

## FAZA 0 — Audit və baza ölçmə

1. Bütün `app/`, `lib/`, `next.config.ts`, `middleware.ts` fayllarını oxu.
2. `SEO-AUDIT.md` faylı yarat: yuxarıdakı 13 problemi təsdiqlə/təkzib et və **öz aşkarladıqlarını əlavə et**.
3. Hər problemə **Təsir (yüksək/orta/aşağı)** və **Çətinlik** ver, prioritet matrisi qur.
4. Mövcud vəziyyəti sənədləşdir: hansı səhifədə hansı schema var, hansında yoxdur — cədvəl şəklində.

**Bu faza sonunda kod dəyişmir. Yalnız hesabat.**

---

## FAZA 1 — Vahid məlumat mənbəyi (ən kritik)

1. İctimai səhifələri `app/data.ts`-dən **Prisma-ya** keçir (`lib/queries.ts` üzərindən): `app/[lang]/page.tsx`, `cars/page.tsx`, `cars/[id]/page.tsx`, `blog/page.tsx`, `blog/[id]/page.tsx`, `services/page.tsx`, `PopularCars`, `BlogPreview`, `CarsClient`.
2. `app/sitemap.ts`-i DB-dən oxuyan **dinamik** sitemap-a çevir (`force-static` götürülür, `revalidate` qoyulur).
3. `lastModified` üçün DB-dəki real `updatedAt` sahəsindən istifadə et — `new Date()` YOX.
4. FAQ, Service, Company məlumatları da DB-dən gəlsin ki, schema real məzmunla sinxron olsun.
5. ISR strategiyası qur: kataloq səhifələri üçün `revalidate`, admin panelində dəyişiklik olanda `revalidatePath`/`revalidateTag`.
6. `app/data.ts` yalnız seed/fallback rolunda qalsın (və ya tamamilə çıxarılsın — qərarını əsaslandır).

---

## FAZA 2 — URL arxitekturası (slug)

1. Prisma sxeminə `slug` sahəsi əlavə et (`Car`, `Blog`, `Category` üçün; unikal indeks + migration).
2. Slug generatoru yaz: **Azərbaycan hərflərini düzgün transliterasiya etsin** (`ə→e, ğ→g, ı→i, ö→o, ü→u, ç→c, ş→s`) — nəticə ASCII, kiçik hərf, defisli olsun. `mercedes-benz-g63-amg`.
3. Admin formalarında slug avtomatik doldurulsun, amma əl ilə redaktə oluna bilsin (SEO üçün vacibdir).
4. Route-ları `/[lang]/cars/[slug]` və `/[lang]/blog/[slug]` formasına keçir.
5. **Köhnə rəqəm ID URL-lərindən yeni slug URL-lərinə 301 redirect** qur (`next.config.ts` redirects və ya route-daxili `permanentRedirect`). Heç bir köhnə link 404 verməməlidir.
6. Kateqoriya üçün indekslənən URL-lər aç: `/cars/kateqoriya/suv`, `/cars/kateqoriya/sport` və s. (client filtri qalsın, amma hər kateqoriyanın öz canonical səhifəsi olsun).
7. Filtr/sorğu parametrli URL-lər (`?brand=`) `canonical` ilə əsas səhifəyə yönəlsin — dublikat məzmun olmasın.

---

## FAZA 3 — Texniki SEO tamamlaması

1. **Şrift:** `subsets: ["latin", "latin-ext", "cyrillic"]` (cyrillic — rus dili üçün), `display: "swap"`, `preload` düzgün konfiqurasiya.
2. **Metadata:** hər səhifədə `alternatesFor()` işlədildiyini yoxla; yeni səhifələr üçün də tətbiq et. `robots` direktivləri: filtr/axtarış nəticələri `noindex, follow`.
3. **Icon dəsti:** `app/icon.svg`, `app/apple-icon.png`, `app/manifest.webmanifest` (name, short_name, theme_color `#020202`, icons, lang, start_url dil-aware).
4. **Dinamik OG şəkilləri:** `opengraph-image.tsx` (next/og) — avtomobil səhifəsi üçün model adı + qiymət, bloq üçün başlıq. Statik fallback qalsın.
5. **Sitemap sistemi:** böyüdükcə bölünə bilən sitemap index (`generateSitemaps`), və ayrıca **şəkil sitemap** məlumatı (`images` sahəsi).
6. **robots.ts:** parametrli URL-ləri (`/*?*sort=`), admin, api bağla; `/uploads/` açıq qalsın.
7. **IndexNow** inteqrasiyası (Bing/Yandex üçün): admin paneldə məzmun dərc olunanda URL-i ping et.
8. **Verification meta**-lar üçün env dəyişənləri hazırla (`GOOGLE_SITE_VERIFICATION`, `YANDEX_VERIFICATION`) və `metadata.verification`-a bağla — dəyər boşdursa render olunmasın.

---

## FAZA 4 — Struktur data genişləndirməsi

Mövcud `lib/schema.ts`-i tamamla:

1. **`Vehicle`** tipini `Product+Car` ilə birlikdə tam doldur: `vehicleTransmission`, `numberOfDoors`, `vehicleSeatingCapacity`, `bodyType`, `driveWheelConfiguration`, `fuelEfficiency`, `mileageFromOdometer` (məlumat varsa).
2. **`Offer` → `priceSpecification`**: gündəlik/həftəlik/aylıq tariflər varsa hamısını ver. `eligibleDuration`, `advanceBookingRequirement`, `deliveryLeadTime`.
3. **`Service`** səhifələri üçün ayrıca `Service` node-ları + `areaServed` + `offers`.
4. **`FAQPage`** — DB-dəki real FAQ-lardan, hər dildə. Həm ana səhifədə, həm də ayrıca `/faq` səhifəsində.
5. **`BreadcrumbList`** — bütün səhifələrdə (indi bəzilərində var, hamısına yay) və **görünən breadcrumb UI** əlavə et (mövcud dizayn dilində, diskret).
6. **`BlogPosting`** üçün real `author` (`Person` entity — müəllif adı, `jobTitle`, `url`) — E-E-A-T. Müəllif məlumatı yoxdursa məndən soruş.
7. **`Review` / `AggregateRating`** — **yalnız real rəylər varsa.** Yoxdursa əlavə etmə, əvəzinə mənə real rəy mənbəyi (Google Business Profile) lazım olduğunu bildir.
8. **`speakable`** — ana səhifə və FAQ üçün.
9. **`sameAs`** — real sosial profillər (`SOCIAL_PROFILES` indi boşdur, məndən istə).
10. **Validasiya:** hər səhifənin JSON-LD-sini `schema.org` və Google Rich Results tələblərinə görə yoxla; yoxlama skripti yaz (`scripts/validate-schema.mjs`) — build-dən sonra bütün route-ları render edib JSON-LD-ni parse etsin, məcburi sahələr yoxdursa xəta versin.

---

## FAZA 5 — GEO: AI mühərrikləri üçün optimallaşdırma (ən çox diqqət bura)

Bu hissə ənənəvi SEO-dan fərqlidir. AI mühərriki səhifəni **sitat gətirmək** üçün oxuyur, sıralamaq üçün yox.

### 5.1 AI crawler icazələri
`app/robots.ts`-ə açıq qaydalar əlavə et:
- **İcazə ver (görünmək istəyirik):** `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Perplexity-User`, `ClaudeBot`, `Claude-User`, `Claude-SearchBot`, `Google-Extended`, `Applebot-Extended`, `Bingbot`, `YandexBot`, `Amazonbot`, `Meta-ExternalAgent`.
- Hər biri üçün `/admin`, `/api` bağlı qalsın.
- **`GPTBot` və `CCBot`** (təlim məlumatı toplayanlar) üçün ayrıca qərar lazımdır — mənə sualla gəl, defolt olaraq icazə ver, amma seçimi izah et.

### 5.2 `llms.txt` və `llms-full.txt`
`app/llms.txt/route.ts` yarat (`text/plain`):
- Şirkətin bir cümləlik tərifi, yerləşməsi, əlaqə, iş saatları.
- Xidmətlərin siyahısı, qiymət diapazonu, əsas şərtlər (sığorta, depozit, yaş həddi, yürüş limiti).
- Əsas səhifələrin linkləri qısa təsvirlə (Markdown link siyahısı).
- Avtomobil parkının xülasəsi (model + kateqoriya + gündəlik qiymət).
- `llms-full.txt` — genişlənmiş versiya: bütün FAQ-lar, tam şərtlər, tam avtopark cədvəli.
- **DB-dən dinamik generasiya olunsun**, əl ilə yazılmasın. `revalidate` ilə.

### 5.3 Məzmun strukturu — "sitat gətirilə bilən" format
AI-lar strukturlaşdırılmış, faktla dolu, cavab-öndə mətni sitat gətirir. Hər əsas səhifədə:
- **Cavab-öndə paraqraf:** səhifənin ilk 1-2 cümləsi sualın birbaşa cavabı olsun. ("Bakıda premium avtomobil icarəsi gündəlik 400 ₼-dan başlayır və tam KASKO sığorta qiymətə daxildir.")
- **Konkret rəqəmlər:** qiymət, il, məsafə limiti, çatdırılma vaxtı, minimum yaş, depozit məbləği. Ümumi ifadələr ("sərfəli qiymətlər") — AI üçün dəyərsizdir.
- **Cədvəllər:** avtopark cədvəli (model / kateqoriya / mühərrik / gündəlik qiymət), tarif cədvəli, şərtlər cədvəli. HTML `<table>` ilə, semantik `<thead>/<tbody>` ilə.
- **Sual formatlı H2/H3 başlıqlar:** "Bakıda avtomobil icarəsi neçəyədir?", "Depozit tələb olunurmu?", "Aeroporta çatdırılma pulsuzdur?" — real axtarış sualları ilə eyni sözlərlə.
- **Tarix siqnalı:** "2026-cı il tarifləri", `dateModified` görünən şəkildə səhifədə.
- **Entity aydınlığı:** "RentCarBaku" adı, "Bakı", "Azərbaycan", "Heydər Əliyev Beynəlxalq Aeroportu" kimi entity-lər mətndə açıq keçsin — zamir arxasında gizlənməsin.

### 5.4 DOM görünürlüyü (kritik texniki nüans)
AI crawler-lərin əksəriyyəti **JavaScript icra etmir və ya tam etmir**. Ona görə:
- **`Faq.tsx`-i düzəlt:** bütün cavablar HTML-də olsun. `AnimatePresence`-lə mount/unmount əvəzinə həmişə render olunsun, `hidden`/`max-height` + CSS ilə gizlədilsin (`<details>/<summary>` ən yaxşı variantdır — animasiyanı saxlamaqla). Vizual davranış eyni qalmalıdır.
- Bütün client komponentlərini yoxla: `CarsClient`, `Testimonials`, `Brands`, `HowItWorks`, `Features` — məzmun ilkin HTML-də varmı? `curl` ilə yoxla, `npm run build && npm start` sonra:
  ```bash
  curl -s http://localhost:3000/az | grep -c "axtardığın-mətn"
  ```
- Swiper/carousel içindəki məzmun (rəylər, brendlər) serverdə render olunsun.
- Hər avtomobil kartında qiymət və kateqoriya mətn kimi HTML-də olsun (yalnız şəkil/ikon yox).

### 5.5 Maşınoxunaqlı fakt bloku
Hər avtomobil səhifəsində və `/services`-də **"Qısa faktlar"** bloku: `<dl>` strukturunda ad-dəyər cütləri (mühərrik, güc, sürət, oturacaq, il, gündəlik qiymət, depozit, sığorta, yürüş limiti). Bu, həm istifadəçi üçün faydalıdır, həm AI üçün ideal çıxarış mənbəyidir.

---

## FAZA 6 — Məzmun və landing səhifələr

Aşağıdakı səhifələri **3 dildə**, mövcud dizayn dilində yarat (hər biri: unikal metadata, schema, breadcrumb, sitemap qeydiyyatı, daxili linklər):

1. `/faq` — bütün FAQ-lar, `FAQPage` schema, kateqoriyalara bölünmüş.
2. `/cars/kateqoriya/[slug]` — SUV, Sport, Business, Ultra Lüks (DB-dəki kateqoriyalardan dinamik).
3. `/xidmetler/aeroport-transfer` (və en/ru ekvivalentləri) — Heydər Əliyev Aeroportuna çatdırılma.
4. `/xidmetler/surucu-ile-icare` — sürücü ilə icarə.
5. `/xidmetler/toy-avtomobili` — toy avtomobili.
6. `/xidmetler/uzunmuddetli-icare` — korporativ/uzunmüddətli.
7. `/qiymetler` — tam tarif cədvəli (gündəlik/həftəlik/aylıq), şəffaf şərtlər.

**Hər landing səhifəsi üçün minimum:** cavab-öndə giriş, faktlarla cədvəl, 4-6 səhifəyə xas FAQ, aidiyyatlı avtomobillərə daxli link, CTA (WhatsApp/zəng).

**Daxili keçidlər:** avtomobil ↔ kateqoriya ↔ xidmət ↔ bloq arasında məntiqli, təsviri anchor mətnli linklər qur ("Bakıda SUV icarəsi" — "buraya klikləyin" YOX). Hər avtomobil səhifəsinin sonunda 3-4 oxşar avtomobil bloku.

**URL-lərin dil variantları:** `hreflang` düzgün işləməsi üçün hər dildə fərqli slug istifadə edirsənsə, `alternatesFor()`-u yol-xəritəsi (path map) ilə genişləndirməli olacaqsan. Sadəlik naminə bütün dillərdə eyni slug saxlamaq da qəbul edilən qərardır — hansını seçdiyini əsaslandır.

---

## FAZA 7 — Performans / Core Web Vitals

Google sıralaması və AI crawler-in səhifəni tam yükləyə bilməsi üçün.

1. **LCP:** hero şəkli `priority` + düzgün `sizes` + `fetchPriority="high"`. Hero-nun `motion` animasiyası LCP elementini gecikdirməsin (opacity animasiyası ilkin render-i bloklamasın).
2. **Xarici şəkillər:** `pngmart.com`/`unsplash.com`-dan asılılığı azalt — şəkilləri `public/` və ya öz storage-ə köçür (ölçü optimallaşdırılmış AVIF/WebP). Bu həm LCP, həm etibarlılıq, həm də şəkil SEO üçündür.
3. **INP:** `lenis` smooth scroll və `framer-motion` scroll listener-lərini yoxla; `prefers-reduced-motion` dəstəyi əlavə et (əlçatanlıq + performans).
4. **Bundle:** `swiper`, `framer-motion` üçün dinamik import; ilkin ekranda görünməyən komponentlər (`Testimonials`, `Faq`, `VideoBanner`) `next/dynamic` ilə.
5. **CLS:** bütün `<Image>` üçün `width/height` və ya `fill`+aspect-ratio konteyner; şrift `swap` ilə metrik fallback.
6. **Caching:** statik aktivlər üçün uzun `Cache-Control`, səhifələr üçün ISR.
7. Ölçmə: `npm run build` çıxışındakı route ölçülərini əvvəl/sonra müqayisə et və hesabatda göstər.

---

## FAZA 8 — Semantika və əlçatanlıq

1. **Hər səhifədə tam bir `<h1>`.** Heading iyerarxiyası atlamasız (h1→h2→h3).
2. Semantik landmark-lar: `<header>`, `<nav>`, `<main>`, `<article>`, `<aside>`, `<footer>` — hər səhifədə `<main>` olsun.
3. "Skip to content" linki.
4. Bütün şəkillərdə mənalı `alt` (dekorativlərdə `alt=""`), `lib/seo.ts`-dəki mövcud alt generatorlarından istifadə et.
5. Rəng kontrastı: `text-gray-500` tünd fonda WCAG AA-dan keçirmi — yoxla, keçmirsə **minimal** tonlama düzəlişi et (dizaynı pozmadan).
6. Klaviatura naviqasiyası: focus-visible halqaları görünsün.
7. Formalarda `<label>` bağlantısı, xəta mesajları `aria-live` ilə.

---

## FAZA 9 — Yoxlama, avtomatlaşdırma və hesabat

1. **Yoxlama skriptləri yaz** (`scripts/`):
   - `seo-check.mjs` — build sonrası bütün route-ları çək: title uzunluğu (30-60), description (120-160), tək h1, canonical mövcudluğu, hreflang qarşılıqlılığı, alt-sız şəkil, JSON-LD parse edilirmi.
   - `check-links.mjs` — daxili link 404-ləri, redirect zəncirləri.
   - `package.json`-a `"seo:check"` skripti kimi əlavə et.
2. **Sənədləşdirmə:** `SEO-GEO-REPORT.md` — nə edildi, hansı fayllar, əvvəl/sonra müqayisəsi, deploy-dan sonra əl ilə görüləcək işlərin siyahısı (GSC/Bing qeydiyyatı, sitemap göndərilməsi, Google Business Profile, sosial profillər).
3. **`CLAUDE.md`** yarat: gələcəkdə yeni səhifə/avtomobil əlavə edərkən SEO qaydalarının nə olduğu (yeni səhifə → metadata + schema + sitemap + hreflang + daxili link).

---

## 5. QƏBUL KRİTERİYALARI (iş bitib sayılmır, əgər bunlar ✅ deyilsə)

- [ ] `npx tsc --noEmit` və `npm run build` xətasız keçir; `any` yoxdur.
- [ ] Vizual görünüş dəyişməyib (dəyişənləri hesabatda ayrıca sadalanıb və əsaslandırılıb).
- [ ] Admin paneldən əlavə edilən avtomobil/məqalə **avtomatik** olaraq: səhifədə + sitemap-da + schema-da + `llms.txt`-də görünür.
- [ ] Hər ictimai URL: unikal title/description, canonical, 3 dil üçün hreflang + x-default, ən azı bir JSON-LD node.
- [ ] Köhnə `/cars/1` tipli URL-lər 301 ilə yeni slug-a yönəlir, 404 yoxdur.
- [ ] `curl` ilə çəkilən **JS-siz HTML**-də: bütün FAQ cavabları, bütün avtomobil adları+qiymətləri, bütün rəy mətnləri var.
- [ ] `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/manifest.webmanifest` düzgün cavab verir.
- [ ] Google Rich Results Test və Schema Markup Validator xətasızdır (Organization, Product, FAQPage, BreadcrumbList, BlogPosting).
- [ ] Heç bir uydurma rəy/reytinq/statistika əlavə olunmayıb.
- [ ] `npm run seo:check` təmiz keçir.
- [ ] `SEO-AUDIT.md`, `SEO-GEO-REPORT.md`, `CLAUDE.md` mövcuddur.

---

## 6. BAŞLAMAZDAN ƏVVƏL MƏNDƏN SORUŞ

Bu məlumatlar olmadan uydurma dəyər yazma — mütləq soruş:

1. **Real domen** (indi `rentcarbaku.az` placeholder-dir) və `NEXT_PUBLIC_SITE_URL`.
2. **Real telefon, WhatsApp, e-poçt** (indi `+994 50 123 45 67` saxta görünür).
3. **Real ofis ünvanı və koordinatlar** (indi Port Baku Towers yazılıb — təsdiqlə).
4. **Real sosial profillər** (`SOCIAL_PROFILES` boşdur) — Instagram, Facebook, LinkedIn, TikTok, Google Business Profile.
5. **Real biznes faktları:** neçə ildir fəaliyyət, avtopark sayı, minimum sürücü yaşı, depozit siyasəti, gündəlik yürüş limiti, sığorta əhatəsi, çatdırılma zonası və qiyməti.
6. **Real rəylər varmı?** Varsa mənbəyi (Google/TripAdvisor) — yoxdursa `Review` schema-sı əlavə etmirəm.
7. **Bloq müəllifi** — E-E-A-T üçün real ad/vəzifə.
8. **GPTBot və CCBot-a icazə verilsinmi?** (təlim məlumatı toplama — biznes qərarıdır).
9. **Prisma SQLite prod-da qalacaq, yoxsa Postgres-ə keçəcək?** (ISR və sitemap strategiyasına təsir edir).

**Diqqət:** repoda `.env` və `.env.backup-preaudit` faylları commit olunub. İşə başlamazdan əvvəl bunu mənə xatırlat və `.gitignore`-a əlavə etməyi/git tarixçəsindən təmizləməyi təklif et.

---

## 7. İLK ADDIM

**FAZA 0-dan başla.** Kodu oxu, `SEO-AUDIT.md` yaz, 6-cı bölmədəki sualları mənə ver. Cavabları almadan FAZA 1-ə keçmə (FAZA 1 real biznes məlumatından asılı deyil — istəsən paralel başlaya bilərsən, amma məni məlumatlandır).
