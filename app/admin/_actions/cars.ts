"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import {
  LIMITS,
  bool,
  checkImageValue,
  checkLengths,
  checkMultiLangLength,
  checkRange,
  int,
  multiLang,
  plainStr,
  requireAllLanguages,
  resolveSlugs,
  revalidateSite,
  str,
  type ActionState,
  type SlugFields,
} from "@/lib/form";
import type { IndexNowTarget } from "@/lib/indexnow";

const LIST_PATH = "/admin/cars";

/** Avtomobil dəyişdikdə IndexNow-a bildirilən səhifələr. */
function carTargets(slugs: SlugFields): IndexNowTarget[] {
  return [
    "/",
    "/cars",
    { az: `/cars/${slugs.slugAz}`, en: `/cars/${slugs.slugEn}`, ru: `/cars/${slugs.slugRu}` },
  ];
}

/**
 * Bütün mətn sahələri `plainStr` ilə oxunur — bu sahələr saytda düz mətn kimi
 * göstərilir, ona görə HTML ümumiyyətlə saxlanılmır (saxlanılan XSS qapısı bağlanır).
 */
function readForm(formData: FormData) {
  return {
    image: str(formData, "image"),
    ...multiLang(formData, "model"),
    ...multiLang(formData, "desc"),
    ...multiLang(formData, "slug"),
    maxSpeed: plainStr(formData, "maxSpeed"),
    power: plainStr(formData, "power"),
    seats: int(formData, "seats", 4),
    fuel: plainStr(formData, "fuel"),
    engine: plainStr(formData, "engine"),
    year: plainStr(formData, "year"),
    pricePerDay: int(formData, "pricePerDay"),
    isFeatured: bool(formData, "isFeatured"),
    order: int(formData, "order"),
    brand: plainStr(formData, "brand"),
    categoryId: int(formData, "categoryId"),
  };
}


/**
 * Slug sütunlarını həll edir: forma boş göndərilibsə {source} mətnindən
 * avtomatik yaradılır, əl ilə yazılıbsa format və unikallıq yoxlanılır.
 */
async function slugsFor(
  data: ReturnType<typeof readForm>,
  currentId: number | null
) {
  return resolveSlugs({
    submitted: {
      slugAz: data.slugAz,
      slugEn: data.slugEn,
      slugRu: data.slugRu,
    },
    source: {
      Az: data.modelAz,
      En: data.modelEn,
      Ru: data.modelRu,
    },
    fallbackPrefix: "car",
    isTaken: async (suffix, slug) => {
      const where =
        suffix === "Az"
          ? { slugAz: slug }
          : suffix === "En"
            ? { slugEn: slug }
            : { slugRu: slug };

      const row = await prisma.car.findFirst({ where, select: { id: true } });
      return row !== null && row.id !== currentId;
    },
  });
}

async function validate(data: ReturnType<typeof readForm>): Promise<string | null> {
  const modelError = requireAllLanguages(data, "model", "Model");
  if (modelError) return modelError;

  if (!data.brand) return "Marka yazılmalıdır.";
  if (!data.categoryId) return "Kateqoriya seçilməlidir.";
  if (!data.image) return "Avtomobilin şəkli əlavə edilməlidir.";
  if (data.pricePerDay <= 0) return "Günlük qiymət 0-dan böyük olmalıdır.";

  // Uzunluq limitləri
  const lengthError =
    checkMultiLangLength(data, "model", LIMITS.short, "Model") ??
    checkMultiLangLength(data, "desc", LIMITS.medium, "Təsvir") ??
    checkLengths([
      [data.brand, LIMITS.short, "Marka"],
      [data.maxSpeed, LIMITS.short, "Maks. sürət"],
      [data.power, LIMITS.short, "At gücü"],
      [data.fuel, LIMITS.short, "Yanacaq"],
      [data.engine, LIMITS.short, "Mühərrik"],
      [data.year, LIMITS.short, "İl"],
      [data.image, LIMITS.medium, "Şəkil"],
    ]);
  if (lengthError) return lengthError;

  // Rəqəm aralıqları
  const rangeError =
    checkRange(data.seats, 1, 100, "Oturacaq sayı") ??
    checkRange(data.pricePerDay, 1, 10_000_000, "Günlük qiymət") ??
    checkRange(data.order, 0, 100_000, "Sıra");
  if (rangeError) return rangeError;

  // Şəkil dəyəri təhlükəsizdirmi?
  const imageError = checkImageValue(data.image, "Şəkil");
  if (imageError) return imageError;

  /*
   * Kateqoriya həqiqətən mövcuddurmu? Yoxlanmasa Prisma xarici açar xətası
   * atır və istifadəçi işlənməmiş 500 səhifəsi görür (həm də daxili
   * strukturu açıqlayan mesajla).
   */
  const categoryExists = await prisma.category.count({ where: { id: data.categoryId } });
  if (categoryExists === 0) return "Seçilmiş kateqoriya mövcud deyil.";

  return null;
}

export async function createCar(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();

  const data = readForm(formData);
  const error = await validate(data);
  if (error) return { error };

  const slugs = await slugsFor(data, null);
  if ("error" in slugs) return { error: slugs.error };

  await prisma.car.create({ data: { ...data, ...slugs.slugs } });

  revalidateSite(LIST_PATH, carTargets(slugs.slugs));
  redirect(LIST_PATH);
}

export async function updateCar(
  id: number,
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();

  const data = readForm(formData);
  const error = await validate(data);
  if (error) return { error };

  if (!Number.isInteger(id)) return { error: "Yanlış sorğu." };

  const slugs = await slugsFor(data, id);
  if ("error" in slugs) return { error: slugs.error };

  await prisma.car.update({ where: { id }, data: { ...data, ...slugs.slugs } });

  revalidateSite(LIST_PATH, carTargets(slugs.slugs));
  redirect(LIST_PATH);
}

export async function deleteCar(id: number) {
  await requireAdmin();

  if (!Number.isInteger(id)) return;

  await prisma.car.delete({ where: { id } });
  // Silinən səhifənin özü göndərilmir (404 olur) — yalnız siyahılar yenilənir.
  revalidateSite(LIST_PATH, ["/", "/cars"]);
}
