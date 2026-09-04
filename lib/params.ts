/**
 * URL parametrlərinin təhlükəsiz oxunması.
 *
 * `Number("abc")` -> NaN, `Number("1e999")` -> Infinity. Belə dəyər birbaşa
 * Prisma-ya ötürülsə, istifadəçi 500 səhifəsi (və daxili xəta detalları) görür.
 * Bunun əvəzinə `null` qaytarılır və səhifə 404 verir.
 */
export function parseId(value: string | undefined | null): number | null {
  if (typeof value !== "string") return null;

  const trimmed = value.trim();
  // Yalnız müsbət tam ədəd (başında sıfır, "+", boşluq, nöqtə olmadan).
  if (!/^[1-9]\d{0,15}$/.test(trimmed)) return null;

  const parsed = Number(trimmed);
  if (!Number.isSafeInteger(parsed) || parsed <= 0) return null;

  return parsed;
}
