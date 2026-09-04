/**
 * Yüklənən faylın həqiqətən təhlükəsiz şəkil olduğunu yoxlayır.
 *
 * Bu fayl bilərəkdən `server-only`-dan asılı DEYİL — beləliklə həm server
 * action-dan çağırıla, həm də ayrıca test edilə bilər.
 *
 * ƏSAS PRİNSİP: faylın adı və brauzerin göndərdiyi MIME tipi ETİBARSIZDIR.
 * Format yalnız faylın öz məzmunundan təyin olunur.
 */

import sharp from "sharp";

/** Yalnız rastr formatlar — SVG bilərəkdən yoxdur (skript daşıya bilir). */
export const ALLOWED_FORMATS = ["jpeg", "png", "webp", "avif", "gif"] as const;
export type AllowedFormat = (typeof ALLOWED_FORMATS)[number];

/** `sharp`-ın format adından fayl uzantısına. */
export const FORMAT_EXTENSION: Record<AllowedFormat, string> = {
  jpeg: ".jpg",
  png: ".png",
  webp: ".webp",
  avif: ".avif",
  gif: ".gif",
};

export const MAX_SIZE = 5 * 1024 * 1024; // 5 MB
/** Decompression bomb qoruması. */
export const MAX_PIXELS = 50_000_000;
export const MAX_DIMENSION = 10_000;

export type ValidationResult =
  | { ok: true; format: AllowedFormat; extension: string; width: number; height: number }
  | { ok: false; error: string };

/** Faylın ilk baytları həqiqətən şəkilə oxşayırmı? (ucuz ilkin süzgəc) */
export function hasImageMagicBytes(buffer: Buffer): boolean {
  if (buffer.length < 12) return false;

  // JPEG
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return true;
  // PNG
  if (
    buffer
      .subarray(0, 8)
      .equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
  ) {
    return true;
  }
  // GIF87a / GIF89a
  if (buffer.subarray(0, 4).toString("ascii") === "GIF8") return true;
  // WEBP  ("RIFF" .... "WEBP")
  if (
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return true;
  }
  // AVIF / HEIF ("....ftyp")
  if (buffer.subarray(4, 8).toString("ascii") === "ftyp") return true;

  return false;
}

/** Faylın məzmununu tam yoxlayır. */
export async function validateImageBuffer(buffer: Buffer): Promise<ValidationResult> {
  if (buffer.byteLength === 0) {
    return { ok: false, error: "Fayl boşdur." };
  }

  if (buffer.byteLength > MAX_SIZE) {
    return { ok: false, error: "Faylın həcmi 5 MB-dan çox olmamalıdır." };
  }

  if (!hasImageMagicBytes(buffer)) {
    return {
      ok: false,
      error: "Fayl şəkil deyil. JPG, PNG, WEBP, AVIF və ya GIF yükləyin.",
    };
  }

  let format: string | undefined;
  let width: number | undefined;
  let height: number | undefined;

  try {
    const metadata = await sharp(buffer, { limitInputPixels: MAX_PIXELS }).metadata();
    format = metadata.format;
    width = metadata.width;
    height = metadata.height;
  } catch {
    return { ok: false, error: "Şəkil oxunmadı və ya zədəlidir." };
  }

  if (!format || !(ALLOWED_FORMATS as readonly string[]).includes(format)) {
    return {
      ok: false,
      error:
        "Yalnız JPG, PNG, WEBP, AVIF və GIF formatları qəbul olunur (SVG qəbul edilmir).",
    };
  }

  if (!width || !height || width > MAX_DIMENSION || height > MAX_DIMENSION) {
    return {
      ok: false,
      error: `Şəklin ölçüsü ${MAX_DIMENSION}x${MAX_DIMENSION} pikseldən böyük olmamalıdır.`,
    };
  }

  const allowedFormat = format as AllowedFormat;

  return {
    ok: true,
    format: allowedFormat,
    extension: FORMAT_EXTENSION[allowedFormat],
    width,
    height,
  };
}
