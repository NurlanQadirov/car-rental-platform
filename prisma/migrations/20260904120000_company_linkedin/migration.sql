-- CompanyInfo: LinkedIn profil linki.
-- Footer-dəki LinkedIn ikonu indiyə qədər `href="#"` idi (ölü link) — indi bu
-- sütundan qidalanır və boş olduqda link ümumiyyətlə render olunmur.
ALTER TABLE "CompanyInfo" ADD COLUMN "linkedin" TEXT NOT NULL DEFAULT '';
