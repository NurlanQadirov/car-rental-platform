"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import {
  LIMITS,
  checkImageValue,
  checkLengths,
  checkMultiLangLength,
  checkRange,
  int,
  multiLang,
  requireAllLanguages,
  revalidateSite,
  str,
  type ActionState,
} from "@/lib/form";
import { stripTags } from "@/lib/sanitize";

const LIST_PATH = "/admin/services";

/**
 * `icon` ya Lucide ikon adıdır ("ShieldCheck"), ya da yüklənmiş şəkil yolu.
 * Hər iki halda HTML/skript sxemi qəbul edilmir.
 */
function readForm(formData: FormData) {
  const title = multiLang(formData, "title");
  const desc = multiLang(formData, "desc");
  return {
    icon: stripTags(str(formData, "icon")),
    titleAz: stripTags(title.titleAz),
    titleEn: stripTags(title.titleEn),
    titleRu: stripTags(title.titleRu),
    descAz: stripTags(desc.descAz),
    descEn: stripTags(desc.descEn),
    descRu: stripTags(desc.descRu),
    order: int(formData, "order"),
  };
}

function validate(data: ReturnType<typeof readForm>): string | null {
  const requiredError = requireAllLanguages(data, "title", "Başlıq");
  if (requiredError) return requiredError;

  const lengthError =
    checkMultiLangLength(data, "title", LIMITS.short, "Başlıq") ??
    checkMultiLangLength(data, "desc", LIMITS.long, "Təsvir") ??
    checkLengths([[data.icon, LIMITS.medium, "İkon"]]);
  if (lengthError) return lengthError;

  // İkon şəkil yoludursa (məs. "/uploads/..."), dəyər təhlükəsiz olmalıdır.
  if (/^(https?:\/\/|\/)/.test(data.icon)) {
    const iconError = checkImageValue(data.icon, "İkon");
    if (iconError) return iconError;
  }

  return checkRange(data.order, 0, 100_000, "Sıra");
}

export async function createService(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();

  const data = readForm(formData);
  const error = validate(data);
  if (error) return { error };

  await prisma.service.create({ data });

  revalidateSite(LIST_PATH);
  redirect(LIST_PATH);
}

export async function updateService(
  id: number,
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();

  const data = readForm(formData);
  const error = validate(data);
  if (error) return { error };

  if (!Number.isInteger(id)) return { error: "Yanlış sorğu." };

  await prisma.service.update({ where: { id }, data });

  revalidateSite(LIST_PATH);
  redirect(LIST_PATH);
}

export async function deleteService(id: number) {
  await requireAdmin();

  if (!Number.isInteger(id)) return;

  await prisma.service.delete({ where: { id } });
  revalidateSite(LIST_PATH);
}
