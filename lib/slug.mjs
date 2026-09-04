/**
 * URL slug generatoru.
 *
 * Bu fayl QƏSDƏN `.mjs`-dir: həm Next.js tərəfindən (TypeScript, admin formaları,
 * marşrut həlli), həm də `prisma/*.mjs` skriptləri (seed, backfill) tərəfindən
 * eyni funksiya işlədilməlidir. İki nüsxə saxlamaq slug uyğunsuzluğu deməkdir —
 * bazadakı slug ilə admin panelin təklif etdiyi slug fərqlənərdi.
 *
 * Nəticə həmişə: ASCII, kiçik hərf, yalnız [a-z0-9-], defislə ayrılmış.
 *
 *   slugify("Mercedes-Benz G63 AMG")            -> "mercedes-benz-g63-amg"
 *   slugify("Bakıda Avtomobil İcarəsi")         -> "bakida-avtomobil-icaresi"
 *   slugify("Ultra Lüks")                       -> "ultra-luks"
 *   slugify("Аренда авто в Баку")               -> "arenda-avto-v-baku"
 */

/**
 * Azərbaycan hərfləri.
 *
 * DİQQƏT: `ı` (nöqtəsiz i) və `İ` (nöqtəli böyük i) Unicode-da adi `i`/`I`
 * DEYİL. `String.toLowerCase()` "İ" hərfini "i̇" (i + birləşdirici nöqtə)
 * şəklinə salır, ona görə transliterasiya kiçik hərfə çevirmədən ƏVVƏL edilir.
 */
const AZ_MAP = {
  ə: "e", Ə: "e",
  ğ: "g", Ğ: "g",
  ı: "i", I: "i",
  İ: "i", i: "i",
  ö: "o", Ö: "o",
  ü: "u", Ü: "u",
  ç: "c", Ç: "c",
  ş: "s", Ş: "s",
};

/** Rus dili (`slugRu`) üçün kiril → latın transliterasiyası. */
const RU_MAP = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "e", ж: "zh",
  з: "z", и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o",
  п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "kh", ц: "ts",
  ч: "ch", ш: "sh", щ: "shch", ъ: "", ы: "y", ь: "", э: "e", ю: "yu",
  я: "ya",
};

/** Hərf-hərf əvəzetmə xəritəsi (böyük hərflər RU üçün avtomatik əlavə olunur). */
const CHAR_MAP = { ...AZ_MAP };
for (const [lower, latin] of Object.entries(RU_MAP)) {
  CHAR_MAP[lower] = latin;
  CHAR_MAP[lower.toUpperCase()] = latin;
}

/**
 * Mətni URL slug-ına çevirir.
 *
 * @param {string} value Mənbə mətn (avtomobil modeli, məqalə başlığı, kateqoriya adı).
 * @param {number} [maxLength] Maksimum uzunluq (defolt 80) — söz ortasından kəsmir.
 * @returns {string} ASCII slug. Mətndə heç bir yararlı simvol yoxdursa boş sətir.
 */
export function slugify(value, maxLength = 80) {
  if (typeof value !== "string" || value.trim() === "") return "";

  // 1) Xüsusi hərfləri latına çevir (toLowerCase-dən ƏVVƏL — "İ" problemi).
  let out = "";
  for (const char of value) {
    out += CHAR_MAP[char] ?? char;
  }

  // 2) Qalan diakritikləri ayır və at (é -> e, ñ -> n).
  out = out.normalize("NFD").replace(/[̀-ͯ]/g, "");

  // 3) Kiçik hərf, yalnız [a-z0-9], qalanı defis.
  out = out
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  if (out.length <= maxLength) return out;

  // 4) Sözü ortadan kəsmə — son tam defisə qədər qırp.
  const cut = out.slice(0, maxLength);
  const lastDash = cut.lastIndexOf("-");
  return (lastDash > maxLength * 0.5 ? cut.slice(0, lastDash) : cut).replace(
    /-+$/,
    ""
  );
}

/**
 * Slug-ın URL-də işlənə biləcək formada olduğunu yoxlayır.
 * Admin panelində əl ilə yazılan slug üçün validasiya.
 *
 * @param {string} value
 * @returns {boolean}
 */
export function isValidSlug(value) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

/**
 * Slug-ı unikal edir: `taken` siyahısında varsa sonuna "-2", "-3" ... əlavə edir.
 * Mənbə mətn boş çıxdıqda `fallback` istifadə olunur (məs. "car-7").
 *
 * @param {string} base `slugify()` nəticəsi.
 * @param {(candidate: string) => boolean} isTaken Slug artıq mövcuddurmu?
 * @param {string} fallback `base` boş olduqda istifadə olunan ehtiyat dəyər.
 * @returns {string}
 */
export function uniqueSlug(base, isTaken, fallback) {
  let candidate = base !== "" ? base : fallback;
  if (candidate === "") candidate = "item";

  if (!isTaken(candidate)) return candidate;

  for (let i = 2; i < 1000; i += 1) {
    const next = `${candidate}-${i}`;
    if (!isTaken(next)) return next;
  }

  // Praktikada baş vermir — yalnız sonsuz döngəyə qarşı qoruyucu.
  return `${candidate}-${Date.now()}`;
}
