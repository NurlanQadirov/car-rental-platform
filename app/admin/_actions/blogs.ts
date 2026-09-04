"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import {
  LIMITS,
  checkImageValue,
  checkLengths,
  checkMultiLangLength,
  date,
  multiLang,
  requireAllLanguages,
  revalidateSite,
  str,
  type ActionState,
} from "@/lib/form";
import { sanitizeHtml } from "@/lib/sanitize";

const LIST_PATH = "/admin/blogs";

/**
 * Bloq mətni (`content*`) saytda `dangerouslySetInnerHTML` ilə göstərilir.
 * Ona görə HTML bazaya YAZILMAZDAN ƏVVƏL allow-list ilə təmizlənir:
 * <script>, on* hadisələri, javascript: linkləri və s. silinir.
 * Redaktorun istifadə etdiyi Tailwind `class` atributları toxunulmaz qalır —
 * yazının görünüşü dəyişmir.
 *
 * Başlıq / qısa təsvir / kateqoriya düz mətn kimi göstərilir → HTML tam silinir.
 */
function readForm(formData: FormData) {
  const title = multiLang(formData, "title");
  const excerpt = multiLang(formData, "excerpt");
  const category = multiLang(formData, "category");
  const content = multiLang(formData, "content");

  return {
    image: str(formData, "image"),
    titleAz: stripHtmlText(title.titleAz),
    titleEn: stripHtmlText(title.titleEn),
    titleRu: stripHtmlText(title.titleRu),
    excerptAz: stripHtmlText(excerpt.excerptAz),
    excerptEn: stripHtmlText(excerpt.excerptEn),
    excerptRu: stripHtmlText(excerpt.excerptRu),
    categoryAz: stripHtmlText(category.categoryAz),
    categoryEn: stripHtmlText(category.categoryEn),
    categoryRu: stripHtmlText(category.categoryRu),
    contentAz: sanitizeHtml(content.contentAz),
    contentEn: sanitizeHtml(content.contentEn),
    contentRu: sanitizeHtml(content.contentRu),
    publishedAt: date(formData, "publishedAt"),
  };
}

/** Düz mətn sahələrindən bütün HTML-i silir. */
function stripHtmlText(value: string): string {
  return value.replace(/<[^>]*>/g, "").trim();
}

function validate(data: ReturnType<typeof readForm>): string | null {
  const titleError = requireAllLanguages(data, "title", "Başlıq");
  if (titleError) return titleError;

  const contentError = requireAllLanguages(data, "content", "Əsas mətn");
  if (contentError) return contentError;

  if (!data.image) return "Məqalənin şəkli əlavə edilməlidir.";

  const lengthError =
    checkMultiLangLength(data, "title", LIMITS.short, "Başlıq") ??
    checkMultiLangLength(data, "excerpt", LIMITS.medium, "Qısa təsvir") ??
    checkMultiLangLength(data, "category", LIMITS.short, "Kateqoriya") ??
    checkMultiLangLength(data, "content", LIMITS.html, "Əsas mətn") ??
    checkLengths([[data.image, LIMITS.medium, "Şəkil"]]);
  if (lengthError) return lengthError;

  const imageError = checkImageValue(data.image, "Şəkil");
  if (imageError) return imageError;

  return null;
}

export async function createBlog(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();

  const data = readForm(formData);
  const error = validate(data);
  if (error) return { error };

  await prisma.blog.create({ data });

  revalidateSite(LIST_PATH);
  redirect(LIST_PATH);
}

export async function updateBlog(
  id: number,
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();

  const data = readForm(formData);
  const error = validate(data);
  if (error) return { error };

  if (!Number.isInteger(id)) return { error: "Yanlış sorğu." };

  await prisma.blog.update({ where: { id }, data });

  revalidateSite(LIST_PATH);
  redirect(LIST_PATH);
}

export async function deleteBlog(id: number) {
  await requireAdmin();

  if (!Number.isInteger(id)) return;

  await prisma.blog.delete({ where: { id } });
  revalidateSite(LIST_PATH);
}
