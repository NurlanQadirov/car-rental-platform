import { revalidatePath } from "next/cache";
import { isValidSlug, slugify } from "@/lib/slug.mjs";
import { pingIndexNow, type IndexNowTarget } from "@/lib/indexnow";
import { isSafeHttpUrl, isSafeImageValue, stripTags } from "@/lib/sanitize";

/**
 * Server action-lar üçün kiçik köməkçilər.
 * (Bu fayl "use server" DEYİL — ona görə burada adi funksiyalar da ola bilər.)
 */

/**
 * Formaların `useActionState` ilə qaytardığı vəziyyət.
 * `success` yalnız səhifədə qalan formalarda (məs. Şirkət məlumatları) istifadə olunur.
 */
export type ActionState = { error?: string; success?: boolean };

/**
 * Sahə uzunluğu limitləri.
 *
 * Limitsiz mətn qəbul etmək bazanı və yaddaşı hədəf alan sadə DoS vektorudur
 * (bir sorğuda onlarla meqabayt mətn göndərmək olar).
 */
export const LIMITS = {
  /** Ad, marka, il, yanacaq, ikon adı... */
  short: 200,
  /** Qısa təsvir, ünvan, sual. */
  medium: 1000,
  /** Uzun təsvir, cavab. */
  long: 5000,
  /** Bloq mətni (HTML). */
  html: 100_000,
} as const;

/** Sahənin oxunmasında tətbiq olunan mütləq tavan — bundan artığı kəsilir. */
const HARD_CAP = LIMITS.html;

/**
 * Mətn sahəsi.
 *
 * `FormData.get()` File obyekti də qaytara bilər — yalnız mətn qəbul edilir,
 * əks halda boş sətir. Dəyər HARD_CAP-a qədər kəsilir.
 */
export function str(formData: FormData, key: string): string {
  const value = formData.get(key);
  if (typeof value !== "string") return "";
  return value.slice(0, HARD_CAP).trim();
}

/** Mətn sahəsi — HTML teqləri tamamilə silinir (başlıq, ad və s. üçün). */
export function plainStr(formData: FormData, key: string): string {
  return stripTags(str(formData, key));
}

/** Rəqəm sahəsi. */
export function num(formData: FormData, key: string, fallback = 0): number {
  const parsed = Number(str(formData, key));
  return Number.isFinite(parsed) ? parsed : fallback;
}

/** Tam ədəd sahəsi — kəsr, NaN, Infinity qəbul edilmir. */
export function int(formData: FormData, key: string, fallback = 0): number {
  const parsed = Number(str(formData, key));
  if (!Number.isFinite(parsed)) return fallback;
  return Math.trunc(parsed);
}

/* ------------------------------ Yoxlayıcılar ------------------------------- */

/** Sahə limitdən uzundursa xəta mətni qaytarır. */
export function checkLength(
  value: string,
  limit: number,
  label: string
): string | null {
  if (value.length > limit) {
    return `"${label}" sahəsi ${limit} simvoldan uzun ola bilməz.`;
  }
  return null;
}

/** Bir neçə sahəni birdən yoxlayır: [dəyər, limit, ad]. */
export function checkLengths(
  fields: Array<[string, number, string]>
): string | null {
  for (const [value, limit, label] of fields) {
    const error = checkLength(value, limit, label);
    if (error) return error;
  }
  return null;
}

/** 3 dilli sahənin hər üç variantının uzunluğunu yoxlayır. */
export function checkMultiLangLength(
  values: Record<string, unknown>,
  name: string,
  limit: number,
  label: string
): string | null {
  for (const suffix of ["Az", "En", "Ru"] as const) {
    const value = values[`${name}${suffix}`];
    if (typeof value === "string" && value.length > limit) {
      return `"${label}" (${suffix.toUpperCase()}) ${limit} simvoldan uzun ola bilməz.`;
    }
  }
  return null;
}

/** Tam ədədin icazəli aralıqda olmasını yoxlayır. */
export function checkRange(
  value: number,
  min: number,
  max: number,
  label: string
): string | null {
  if (!Number.isInteger(value)) return `"${label}" tam ədəd olmalıdır.`;
  if (value < min || value > max) {
    return `"${label}" ${min} ilə ${max} arasında olmalıdır.`;
  }
  return null;
}

/**
 * Şəkil sahəsi: yalnız saytdaxili yol ("/uploads/...") və ya http(s) URL.
 * `javascript:` / `data:` kimi dəyərlər saxlanılan XSS-ə yol açardı.
 */
export function checkImageValue(value: string, label = "Şəkil"): string | null {
  if (!isSafeImageValue(value)) {
    return `"${label}" sahəsində yalnız http(s) linki və ya saytdaxili yol ola bilər.`;
  }
  return null;
}

/** Link sahəsi (sosial media, xəritə): yalnız http(s). */
export function checkUrlValue(value: string, label: string): string | null {
  if (!isSafeHttpUrl(value)) {
    return `"${label}" düzgün http(s) linki olmalıdır.`;
  }
  return null;
}

/** Checkbox. */
export function bool(formData: FormData, key: string): boolean {
  return formData.get(key) === "on";
}

/** Tarix sahəsi. */
export function date(formData: FormData, key: string): Date {
  const value = str(formData, key);
  const parsed = value ? new Date(value) : new Date();
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}

/**
 * 3 dilli sahəni oxuyur:
 *   multiLang(formData, "title")  ->  { titleAz, titleEn, titleRu }
 */
export function multiLang<N extends string>(
  formData: FormData,
  name: N
): Record<`${N}Az` | `${N}En` | `${N}Ru`, string> {
  return {
    [`${name}Az`]: str(formData, `${name}Az`),
    [`${name}En`]: str(formData, `${name}En`),
    [`${name}Ru`]: str(formData, `${name}Ru`),
  } as Record<`${N}Az` | `${N}En` | `${N}Ru`, string>;
}

/**
 * 3 dilli sahənin doldurulduğunu yoxlayır.
 * Boş dil varsa, xəta mətni qaytarır — yoxdursa `null`.
 */
export function requireAllLanguages(
  values: Record<string, unknown>,
  name: string,
  label: string
): string | null {
  const missing = (["Az", "En", "Ru"] as const).filter((suffix) => {
    const value = values[`${name}${suffix}`];
    return typeof value !== "string" || value.trim() === "";
  });

  if (missing.length === 0) return null;
  return `"${label}" sahəsi bu dil(lər)də boşdur: ${missing
    .map((suffix) => suffix.toUpperCase())
    .join(", ")}`;
}


/* ---------------------------------- Slug ----------------------------------- */

export type SlugSuffix = "Az" | "En" | "Ru";
export type SlugFields = { slugAz: string; slugEn: string; slugRu: string };

/**
 * Formadan gələn slug-ları həll edir.
 *
 * Qayda:
 *  - Sahə BOŞDURSA — slug avtomatik olaraq mənbə mətndən yaradılır
 *    ("Mercedes-Benz G63 AMG" → "mercedes-benz-g63-amg") və toqquşarsa
 *    sonuna "-2", "-3" əlavə olunur.
 *  - Sahə ƎL İLƎ DOLDURULUBSA — format yoxlanılır və başqa sətirdə istifadə
 *    olunursa XƎTA qaytarılır. Səssizcə dəyişdirilmir: SEO üçün yazılan slug
 *    istifadəçinin xəbəri olmadan başqa şeyə çevrilməməlidir.
 *  - Dilə aid mənbə mətn boşdursa azərbaycanca mətndən istifadə olunur (`tr()` məntiqi).
 */
export async function resolveSlugs(options: {
  /** Formadan gələn xam slug dəyərləri. */
  submitted: Record<`slug${SlugSuffix}`, string>;
  /** Slug boş olduqda istifadə olunan mənbə mətnlər (model / başlıq / ad). */
  source: Record<SlugSuffix, string>;
  /** Mənbə mətn də boş çıxarsa: "car", "blog", "category". */
  fallbackPrefix: string;
  /** Verilmiş slug BAŞQA sətirdə istifadə olunurmu? */
  isTaken: (suffix: SlugSuffix, slug: string) => Promise<boolean>;
}): Promise<{ slugs: SlugFields } | { error: string }> {
  const { submitted, source, fallbackPrefix, isTaken } = options;
  const suffixes: SlugSuffix[] = ["Az", "En", "Ru"];
  const result: Partial<SlugFields> = {};

  // Eyni formada iki dil üçün eyni slug yazılması problem deyil (ayrı sütunlardır).
  for (const suffix of suffixes) {
    const manual = submitted[`slug${suffix}`].trim().toLowerCase();

    if (manual !== "") {
      if (!isValidSlug(manual)) {
        return {
          error: `Slug (${suffix.toUpperCase()}) yalnız kiçik latın hərf, rəqəm və defisdən ibarət ola bilər: "mercedes-benz-g63-amg".`,
        };
      }
      if (await isTaken(suffix, manual)) {
        return {
          error: `Slug (${suffix.toUpperCase()}) artıq başqa sətirdə istifadə olunur: "${manual}".`,
        };
      }
      result[`slug${suffix}`] = manual;
      continue;
    }

    const base = slugify(source[suffix] || source.Az);
    let candidate = base !== "" ? base : `${fallbackPrefix}-${Date.now()}`;

    for (let i = 2; await isTaken(suffix, candidate); i += 1) {
      candidate = `${base !== "" ? base : fallbackPrefix}-${i}`;
      if (i > 500) break;
    }

    result[`slug${suffix}`] = candidate;
  }

  return { slugs: result as SlugFields };
}

/**
 * Admin siyahısını, saytın bütün səhifələrini VƏ metadata marşrutlarını yeniləyir.
 *
 * `revalidatePath("/", "layout")` yalnız səhifələrə (kök layout altındakı) təsir edir —
 * `sitemap.xml` / `robots.txt` ayrıca metadata marşrutlarıdır və açıq göstərilməlidir.
 * Əks halda admin paneldən əlavə edilən avtomobil səhifədə görünər, amma sitemap-da
 * növbəti build-ə qədər görünməzdi.
 */
export function revalidateSite(
  adminPath: string,
  /**
   * Dəyişən ictimai səhifələr — IndexNow ilə Bing/Yandex-ə bildirilir.
   * Verilməsə yalnız keş yenilənir (bildiriş göndərilmir).
   */
  indexNowTargets: IndexNowTarget[] = []
) {
  revalidatePath(adminPath);
  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");
  revalidatePath("/robots.txt");

  /*
   * Gözlənilmir: IndexNow yalnız sürətləndiricidir, məzmun onsuz da bazadadır
   * və sitemap-da görünür. Şəbəkə yavaş olsa admin panel gözləməməlidir.
   * Xətalar `pingIndexNow` daxilində udulur.
   */
  if (indexNowTargets.length > 0) void pingIndexNow(indexNowTargets);
}

/** Siyahı səhifəsinə xəta mesajı ilə qayıtmaq üçün ünvan. */
export function withError(path: string, message: string) {
  return `${path}?error=${encodeURIComponent(message)}`;
}
