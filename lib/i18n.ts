/**
 * Çoxdillilik köməkçiləri.
 *
 * Bazada hər mətn sahəsi 3 sütunda saxlanılır: titleAz / titleEn / titleRu.
 * Bu fayl həmin sütunlar arasında seçim etmək üçün kiçik köməkçilər verir.
 */

export const LOCALES = ["az", "en", "ru"] as const;

export type Locale = (typeof LOCALES)[number];

/** Admin paneldəki dil tablarında görünən adlar. */
export const LOCALE_LABELS: Record<Locale, string> = {
  az: "AZ",
  en: "EN",
  ru: "RU",
};

/** "az" -> "Az" — sütun adının sonluğu. */
export function localeSuffix(locale: Locale): "Az" | "En" | "Ru" {
  return (locale.charAt(0).toUpperCase() + locale.slice(1)) as "Az" | "En" | "Ru";
}

/**
 * Sətirdən verilmiş dilə uyğun mətni götürür.
 * Həmin dildə mətn boşdursa, azərbaycanca versiyaya qayıdır.
 *
 *   tr(car, "model", "en")  ->  car.modelEn  (boşdursa car.modelAz)
 */
export function tr(
  row: Record<string, unknown> | null | undefined,
  field: string,
  locale: Locale
): string {
  if (!row) return "";
  const value = row[`${field}${localeSuffix(locale)}`];
  if (typeof value === "string" && value.trim() !== "") return value;

  const fallback = row[`${field}Az`];
  return typeof fallback === "string" ? fallback : "";
}

/** Sətirdəki 3 dil sütununu {az, en, ru} obyektinə çevirir (formaların defaultValues-u üçün). */
export function trAll(
  row: Record<string, unknown> | null | undefined,
  field: string
): { az: string; en: string; ru: string } {
  return {
    az: (row?.[`${field}Az`] as string) ?? "",
    en: (row?.[`${field}En`] as string) ?? "",
    ru: (row?.[`${field}Ru`] as string) ?? "",
  };
}

/** Naməlum sətri Locale tipinə salır. */
export function toLocale(value: string | undefined): Locale {
  return (LOCALES as readonly string[]).includes(value ?? "")
    ? (value as Locale)
    : "az";
}
