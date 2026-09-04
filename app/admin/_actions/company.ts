"use server";

import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import {
  LIMITS,
  checkLengths,
  checkRange,
  checkUrlValue,
  int,
  multiLang,
  revalidateSite,
  str,
  type ActionState,
} from "@/lib/form";
import { stripTags } from "@/lib/sanitize";

/** Sadə e-poçt forması yoxlaması (RFC-nin tam versiyası deyil — praktik variant). */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Telefon / WhatsApp: rəqəm, boşluq, +, -, mötərizə. */
const PHONE_PATTERN = /^[+()\-\s\d]{5,32}$/;

const PAGE_PATH = "/admin/company";

/**
 * Şirkət məlumatları TƏK sətirdir (id = 1) — əlavə etmə/silmə yoxdur,
 * yalnız redaktə. Ona görə `upsert` istifadə olunur.
 */
export async function updateCompanyInfo(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireAdmin();

  const address = multiLang(formData, "address");

  const data = {
    // Haqqımızda rəqəmləri
    yearsExperience: int(formData, "yearsExperience"),
    happyClients: int(formData, "happyClients"),
    totalCars: int(formData, "totalCars"),

    // Əlaqə (hamısı düz mətn kimi göstərilir — HTML saxlanılmır)
    whatsapp: stripTags(str(formData, "whatsapp")),
    phone: stripTags(str(formData, "phone")),
    email: stripTags(str(formData, "email")),
    addressAz: stripTags(address.addressAz),
    addressEn: stripTags(address.addressEn),
    addressRu: stripTags(address.addressRu),
    mapLink: stripTags(str(formData, "mapLink")),

    // Sosial media
    facebook: stripTags(str(formData, "facebook")),
    instagram: stripTags(str(formData, "instagram")),
    linkedin: stripTags(str(formData, "linkedin")),
    tiktok: stripTags(str(formData, "tiktok")),
    youtube: stripTags(str(formData, "youtube")),
  };

  // Rəqəm aralıqları
  const rangeError =
    checkRange(data.yearsExperience, 0, 500, "Təcrübə (il)") ??
    checkRange(data.happyClients, 0, 10_000_000, "Müştəri sayı") ??
    checkRange(data.totalCars, 0, 1_000_000, "Avtomobil sayı");
  if (rangeError) return { error: rangeError };

  // Uzunluqlar
  const lengthError = checkLengths([
    [data.whatsapp, 32, "WhatsApp"],
    [data.phone, 32, "Telefon"],
    [data.email, LIMITS.short, "E-poçt"],
    [data.addressAz, LIMITS.medium, "Ünvan (AZ)"],
    [data.addressEn, LIMITS.medium, "Ünvan (EN)"],
    [data.addressRu, LIMITS.medium, "Ünvan (RU)"],
    [data.mapLink, LIMITS.medium, "Xəritə linki"],
    [data.facebook, LIMITS.medium, "Facebook"],
    [data.instagram, LIMITS.medium, "Instagram"],
    [data.linkedin, LIMITS.medium, "LinkedIn"],
    [data.tiktok, LIMITS.medium, "TikTok"],
    [data.youtube, LIMITS.medium, "YouTube"],
  ]);
  if (lengthError) return { error: lengthError };

  /*
   * Link sahələri saytda birbaşa `href` kimi istifadə olunur.
   * Yoxlanmasa "javascript:..." yazmaqla saxlanılan XSS yaratmaq olardı.
   */
  const urlError =
    checkUrlValue(data.mapLink, "Xəritə linki") ??
    checkUrlValue(data.facebook, "Facebook") ??
    checkUrlValue(data.instagram, "Instagram") ??
    checkUrlValue(data.linkedin, "LinkedIn") ??
    checkUrlValue(data.tiktok, "TikTok") ??
    checkUrlValue(data.youtube, "YouTube");
  if (urlError) return { error: urlError };

  if (data.email && !EMAIL_PATTERN.test(data.email)) {
    return { error: "E-poçt ünvanı düzgün deyil." };
  }
  if (data.phone && !PHONE_PATTERN.test(data.phone)) {
    return { error: "Telefon nömrəsi düzgün deyil." };
  }
  if (data.whatsapp && !PHONE_PATTERN.test(data.whatsapp)) {
    return { error: "WhatsApp nömrəsi düzgün deyil." };
  }

  await prisma.companyInfo.upsert({
    where: { id: 1 },
    update: data,
    create: { id: 1, ...data },
  });

  revalidateSite(PAGE_PATH);
  return { success: true };
}
