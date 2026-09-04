"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import {
  LIMITS,
  checkMultiLangLength,
  checkRange,
  int,
  multiLang,
  requireAllLanguages,
  resolveSlugs,
  revalidateSite,
  withError,
  type ActionState,
  type SlugFields,
} from "@/lib/form";
import { categoryPath } from "@/lib/seo";
import type { IndexNowTarget } from "@/lib/indexnow";
import { stripTags } from "@/lib/sanitize";

const LIST_PATH = "/admin/categories";

/** Kateqoriya dəyişdikdə IndexNow-a bildirilən səhifələr. */
function categoryTargets(slugs: SlugFields): IndexNowTarget[] {
  return [
    "/cars",
    {
      az: categoryPath("az", slugs.slugAz),
      en: categoryPath("en", slugs.slugEn),
      ru: categoryPath("ru", slugs.slugRu),
    },
  ];
}

function readForm(formData: FormData) {
  const name = multiLang(formData, "name");
  return {
    // Kateqoriya adı düz mətn kimi göstərilir — HTML saxlanılmır.
    nameAz: stripTags(name.nameAz),
    nameEn: stripTags(name.nameEn),
    nameRu: stripTags(name.nameRu),
    ...multiLang(formData, "slug"),
    order: int(formData, "order"),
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
      Az: data.nameAz,
      En: data.nameEn,
      Ru: data.nameRu,
    },
    fallbackPrefix: "category",
    isTaken: async (suffix, slug) => {
      const where =
        suffix === "Az"
          ? { slugAz: slug }
          : suffix === "En"
            ? { slugEn: slug }
            : { slugRu: slug };

      const row = await prisma.category.findFirst({ where, select: { id: true } });
      return row !== null && row.id !== currentId;
    },
  });
}


function validate(data: ReturnType<typeof readForm>): string | null {
  const requiredError = requireAllLanguages(data, "name", "Kateqoriya adı");
  if (requiredError) return requiredError;

  return (
    checkMultiLangLength(data, "name", LIMITS.short, "Kateqoriya adı") ??
    checkRange(data.order, 0, 100_000, "Sıra")
  );
}

export async function createCategory(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();

  const data = readForm(formData);
  const error = validate(data);
  if (error) return { error };

  const slugs = await slugsFor(data, null);
  if ("error" in slugs) return { error: slugs.error };

  await prisma.category.create({ data: { ...data, ...slugs.slugs } });

  revalidateSite(LIST_PATH, categoryTargets(slugs.slugs));
  redirect(LIST_PATH);
}

export async function updateCategory(
  id: number,
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();

  const data = readForm(formData);
  const error = validate(data);
  if (error) return { error };

  if (!Number.isInteger(id)) return { error: "Yanlış sorğu." };

  const slugs = await slugsFor(data, id);
  if ("error" in slugs) return { error: slugs.error };

  await prisma.category.update({ where: { id }, data: { ...data, ...slugs.slugs } });

  revalidateSite(LIST_PATH, categoryTargets(slugs.slugs));
  redirect(LIST_PATH);
}

export async function deleteCategory(id: number) {
  await requireAdmin();

  if (!Number.isInteger(id)) return;

  const carCount = await prisma.car.count({ where: { categoryId: id } });
  if (carCount > 0) {
    redirect(
      withError(
        LIST_PATH,
        `Bu kateqoriya ${carCount} avtomobildə istifadə olunur. Əvvəlcə həmin avtomobilləri dəyişin.`
      )
    );
  }

  await prisma.category.delete({ where: { id } });
  revalidateSite(LIST_PATH);
}
