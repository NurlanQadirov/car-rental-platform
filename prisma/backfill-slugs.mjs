/**
 * Slug backfill — `prebuild` mərhələsində işləyir.
 *
 * Niyə lazımdır: `20260904130000_add_slugs` migrasiyası mövcud sətirlərə
 * müvəqqəti slug ("car-3", "blog-en-1") yazır, çünki Azərbaycan/rus mətnini
 * SQL-də transliterasiya etmək mümkün deyil. Bu skript həmin müvəqqəti
 * dəyərləri real slug ilə əvəz edir.
 *
 * İdempotentdir:
 *  - Yalnız BOŞ və ya "car-12" / "blog-ru-3" / "category-en-5" şablonuna uyğun
 *    slug-ları yenidən yazır.
 *  - Admin paneldə əl ilə təyin edilmiş slug-a TOXUNMUR.
 *
 * Əl ilə də işlədilə bilər:  npm run db:slugs
 */

import { PrismaClient } from "@prisma/client";
import { slugify, uniqueSlug } from "../lib/slug.mjs";

const prisma = new PrismaClient();

const LOCALES = ["Az", "En", "Ru"];

/** "car-12", "car-en-12", "blog-ru-3" — migrasiyanın qoyduğu müvəqqəti dəyər. */
function isPlaceholder(value, prefix) {
  if (value === "") return true;
  return new RegExp(`^${prefix}-(az-|en-|ru-)?\\d+$`).test(value);
}

/**
 * Bir cədvəli emal edir.
 *
 * @param {string} label Konsol üçün ad ("Avtomobil").
 * @param {string} prefix Müvəqqəti slug prefiksi ("car").
 * @param {object} delegate Prisma model delegate-i (prisma.car).
 * @param {string} sourceField Slug hansı sahədən yaranır ("model", "title", "name").
 */
async function backfill(label, prefix, delegate, sourceField) {
  const rows = await delegate.findMany({ orderBy: { id: "asc" } });
  if (rows.length === 0) return;

  // Artıq istifadə olunan slug-lar — unikallıq yoxlaması yaddaşda aparılır.
  const taken = {};
  for (const locale of LOCALES) {
    taken[locale] = new Set(rows.map((row) => row[`slug${locale}`]));
  }

  let changed = 0;

  for (const row of rows) {
    const data = {};

    for (const locale of LOCALES) {
      const current = row[`slug${locale}`];
      if (!isPlaceholder(current, prefix)) continue;

      /*
       * Mənbə: həmin dildəki mətn. Boşdursa `tr()` məntiqi kimi az-a qayıdır —
       * beləliklə tərcüməsi olmayan sətir də mənalı slug alır.
       */
      const source = row[`${sourceField}${locale}`] || row[`${sourceField}Az`] || "";

      // Cari (müvəqqəti) dəyər sərbəst buraxılır ki, öz-özü ilə toqquşmasın.
      taken[locale].delete(current);

      const next = uniqueSlug(
        slugify(source),
        (candidate) => taken[locale].has(candidate),
        `${prefix}-${row.id}`
      );

      taken[locale].add(next);
      data[`slug${locale}`] = next;
    }

    if (Object.keys(data).length > 0) {
      await delegate.update({ where: { id: row.id }, data });
      changed += 1;
    }
  }

  if (changed > 0) {
    console.log(`✓ ${label}: ${changed} sətir üçün slug yazıldı.`);
  }
}

async function main() {
  await backfill("Kateqoriya", "category", prisma.category, "name");
  await backfill("Avtomobil", "car", prisma.car, "model");
  await backfill("Bloq", "blog", prisma.blog, "title");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
