"use server";

import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import { requireAdmin } from "@/lib/require-admin";
import { MAX_SIZE, validateImageBuffer } from "@/lib/image-validation";

/**
 * Şəkil yükləmə.
 *
 * TƏHLÜKƏSİZLİK QEYDLƏRİ:
 *  - SVG QƏBUL EDİLMİR. SVG faylı eyni origin-dən verildiyi üçün içindəki
 *    <script> brauzerdə işləyir — bu, saxlanılan XSS deməkdir.
 *  - Faylın adı və ya MIME başlığı ETİBARLI SAYILMIR. Format faylın öz
 *    məzmunundan təyin olunur (`lib/image-validation.ts`), uzantı da ona görə yazılır.
 *  - Fayl adı serverdə yenidən yaradılır — path traversal mümkün deyil.
 *
 * QEYD: Vercel kimi serversiz platformalarda fayl sistemi daimi deyil.
 * Prod üçün burada S3 / Cloudinary / UploadThing-ə keçmək kifayətdir —
 * qalan kod eyni qalır, çünki hər form sadəcə mətn şəklində yol saxlayır.
 */

export type UploadResult = { url?: string; error?: string };

export async function uploadImage(formData: FormData): Promise<UploadResult> {
  await requireAdmin();

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { error: "Fayl seçilmədi." };
  }

  // Böyük faylı yaddaşa oxumadan əvvəl elan edilmiş həcmi yoxlayırıq.
  if (file.size > MAX_SIZE) {
    return { error: "Faylın həcmi 5 MB-dan çox olmamalıdır." };
  }

  const buffer = Buffer.from(await file.arrayBuffer());

  const validation = await validateImageBuffer(buffer);
  if (!validation.ok) {
    return { error: validation.error };
  }

  const directory = path.join(process.cwd(), "public", "uploads");
  await mkdir(directory, { recursive: true });

  // Ad tamamilə serverdə yaradılır — istifadəçi mətni fayl yoluna düşmür.
  const fileName = `${Date.now()}-${randomUUID().slice(0, 8)}${validation.extension}`;
  const destination = path.join(directory, fileName);

  // Müdafiənin ikinci qatı: hədəf mütləq uploads qovluğunun içində olmalıdır.
  const relative = path.relative(directory, destination);
  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    return { error: "Fayl yolu etibarsızdır." };
  }

  await writeFile(destination, buffer);

  return { url: `/uploads/${fileName}` };
}
