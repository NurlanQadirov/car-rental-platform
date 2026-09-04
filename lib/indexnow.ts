import "server-only";

import {
  LOCALES,
  SITE_URL,
  localizedUrl,
  type LocalizedPaths,
  type SeoLocale,
} from "@/lib/seo";

/**
 * IndexNow — Bing və Yandex-ə "bu URL dəyişdi" bildirişi.
 *
 * Google IndexNow-u dəstəkləmir (o, sitemap `lastmod` və öz cədvəli ilə işləyir),
 * amma Bing, Yandex, Seznam və Naver dəstəkləyir. Bing indeksi həm də ChatGPT-nin
 * axtarış qatını qidalandırır — yəni bu, GEO üçün də faydalıdır.
 *
 * QURULUŞ (`.env`):
 *   INDEXNOW_KEY=<8-128 simvol, [a-zA-Z0-9-]>
 *
 * Açar faylı `/indexnow-key.txt` ünvanında verilir (`app/indexnow-key.txt/route.ts`).
 * IndexNow spesifikasiyası açar faylının adının açarla eyni olmasını TƏLƏB ETMİR —
 * `keyLocation` sahəsi ilə istənilən ünvan göstərilə bilər. Bu, açarı `.env`-də
 * saxlamağa imkan verir (dinamik marşrut adı yaratmadan).
 *
 * Açar təyin edilməyibsə funksiya səssizcə heç nə etmir — inkişaf mühitində və
 * açar konfiqurasiya olunmamış quraşdırmalarda xəta vermir.
 */

const ENDPOINT = "https://api.indexnow.org/indexnow";

/** IndexNow bir sorğuda maksimum 10 000 URL qəbul edir. */
const MAX_URLS = 10_000;

function isConfigured(): boolean {
  const key = process.env.INDEXNOW_KEY?.trim();
  if (!key || key.length < 8) return false;

  // Lokal/şəbəkədən görünməyən host üçün göndərmək mənasızdır.
  if (/localhost|127\.0\.0\.1|\.local(?::|\/|$)/i.test(SITE_URL)) return false;

  return true;
}

/**
 * Bir səhifənin bildiriləcək ünvanı.
 *
 *  - `string` — yol bütün dillərdə eynidir: `"/cars"`.
 *  - `LocalizedPaths` — slug dilə görə fərqlidir:
 *    `{ az: "/cars/ultra-luks", en: "/cars/ultra-luxury", ru: "..." }`.
 *
 * Hər iki halda dil prefiksi (`/az`, `/en`, `/ru`) avtomatik əlavə olunur.
 */
export type IndexNowTarget = string | LocalizedPaths;

/**
 * Verilmiş səhifələrin HƏR DİLDƏKİ ünvanını IndexNow-a göndərir.
 *
 * @param targets `["/cars", { az: "/cars/bmw-m5", en: "...", ru: "..." }]`
 */
export async function pingIndexNow(targets: IndexNowTarget[]): Promise<void> {
  if (!isConfigured() || targets.length === 0) return;

  const key = process.env.INDEXNOW_KEY!.trim();
  const host = new URL(SITE_URL).host;

  const urlList = [
    ...new Set(
      targets.flatMap((target) =>
        LOCALES.map((locale: SeoLocale) =>
          localizedUrl(
            locale,
            typeof target === "string" ? target : target[locale]
          )
        )
      )
    ),
  ].slice(0, MAX_URLS);

  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host,
        key,
        keyLocation: `${SITE_URL}/indexnow-key.txt`,
        urlList,
      }),
      // Admin panelin cavabını gözlətməsin.
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      console.warn(`IndexNow ${response.status}: ${urlList.length} URL göndərilmədi.`);
    }
  } catch (error) {
    /*
     * Şəbəkə xətası admin paneldəki əməliyyatı SINDIRMAMALIDIR — məzmun onsuz da
     * bazaya yazılıb və sitemap-da görünür. IndexNow yalnız sürətləndiricidir.
     */
    console.warn("IndexNow bildirişi göndərilmədi:", (error as Error).message);
  }
}
