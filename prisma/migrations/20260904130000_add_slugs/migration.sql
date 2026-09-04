-- Slug sütunları: Category, Car, Blog — hər dil üçün ayrıca, unikal.
--
-- SQLite-da mövcud sətirlərə NOT NULL + UNIQUE sütun əlavə etmək üçün üç addım
-- lazımdır: (1) default ilə əlavə et, (2) hər sətrə unikal müvəqqəti dəyər yaz,
-- (3) unikal indeks qur. Transliterasiya SQL-də mümkün olmadığı üçün müvəqqəti
-- dəyər "car-<id>" formasındadır; `prisma/backfill-slugs.mjs` (prebuild-də işləyir)
-- onu real slug ilə əvəz edir: "mercedes-benz-g63-amg".

-- ------------------------------- Category -------------------------------
ALTER TABLE "Category" ADD COLUMN "slugAz" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Category" ADD COLUMN "slugEn" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Category" ADD COLUMN "slugRu" TEXT NOT NULL DEFAULT '';

UPDATE "Category" SET "slugAz" = 'category-' || "id" WHERE "slugAz" = '';
UPDATE "Category" SET "slugEn" = 'category-en-' || "id" WHERE "slugEn" = '';
UPDATE "Category" SET "slugRu" = 'category-ru-' || "id" WHERE "slugRu" = '';

CREATE UNIQUE INDEX "Category_slugAz_key" ON "Category"("slugAz");
CREATE UNIQUE INDEX "Category_slugEn_key" ON "Category"("slugEn");
CREATE UNIQUE INDEX "Category_slugRu_key" ON "Category"("slugRu");

-- ---------------------------------- Car ---------------------------------
ALTER TABLE "Car" ADD COLUMN "slugAz" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Car" ADD COLUMN "slugEn" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Car" ADD COLUMN "slugRu" TEXT NOT NULL DEFAULT '';

UPDATE "Car" SET "slugAz" = 'car-' || "id" WHERE "slugAz" = '';
UPDATE "Car" SET "slugEn" = 'car-en-' || "id" WHERE "slugEn" = '';
UPDATE "Car" SET "slugRu" = 'car-ru-' || "id" WHERE "slugRu" = '';

CREATE UNIQUE INDEX "Car_slugAz_key" ON "Car"("slugAz");
CREATE UNIQUE INDEX "Car_slugEn_key" ON "Car"("slugEn");
CREATE UNIQUE INDEX "Car_slugRu_key" ON "Car"("slugRu");

-- --------------------------------- Blog ---------------------------------
ALTER TABLE "Blog" ADD COLUMN "slugAz" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Blog" ADD COLUMN "slugEn" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Blog" ADD COLUMN "slugRu" TEXT NOT NULL DEFAULT '';

UPDATE "Blog" SET "slugAz" = 'blog-' || "id" WHERE "slugAz" = '';
UPDATE "Blog" SET "slugEn" = 'blog-en-' || "id" WHERE "slugEn" = '';
UPDATE "Blog" SET "slugRu" = 'blog-ru-' || "id" WHERE "slugRu" = '';

CREATE UNIQUE INDEX "Blog_slugAz_key" ON "Blog"("slugAz");
CREATE UNIQUE INDEX "Blog_slugEn_key" ON "Blog"("slugEn");
CREATE UNIQUE INDEX "Blog_slugRu_key" ON "Blog"("slugRu");
