-- Marka (Brand) cədvəli silinir; marka adı birbaşa Car cədvəlində mətn sahəsi kimi saxlanılır.
-- Mövcud marka adları İTMİR — köhnə Brand cədvəlindən Car.brand sütununa köçürülür.

PRAGMA foreign_keys=OFF;

-- Yeni struktur: brandId əvəzinə brand (mətn)
CREATE TABLE "new_Car" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "image" TEXT NOT NULL DEFAULT '',
    "brand" TEXT NOT NULL DEFAULT '',
    "modelAz" TEXT NOT NULL,
    "modelEn" TEXT NOT NULL,
    "modelRu" TEXT NOT NULL,
    "descAz" TEXT NOT NULL DEFAULT '',
    "descEn" TEXT NOT NULL DEFAULT '',
    "descRu" TEXT NOT NULL DEFAULT '',
    "maxSpeed" TEXT NOT NULL DEFAULT '',
    "power" TEXT NOT NULL DEFAULT '',
    "seats" INTEGER NOT NULL DEFAULT 4,
    "fuel" TEXT NOT NULL DEFAULT '',
    "engine" TEXT NOT NULL DEFAULT '',
    "year" TEXT NOT NULL DEFAULT '',
    "pricePerDay" INTEGER NOT NULL DEFAULT 0,
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "order" INTEGER NOT NULL DEFAULT 0,
    "categoryId" INTEGER NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Car_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "Category" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- Köhnə məlumatlar + Brand.name köçürülür
INSERT INTO "new_Car" (
    "id", "image", "brand", "modelAz", "modelEn", "modelRu",
    "descAz", "descEn", "descRu", "maxSpeed", "power", "seats",
    "fuel", "engine", "year", "pricePerDay", "isFeatured", "order",
    "categoryId", "createdAt", "updatedAt"
)
SELECT
    c."id", c."image", COALESCE(b."name", ''), c."modelAz", c."modelEn", c."modelRu",
    c."descAz", c."descEn", c."descRu", c."maxSpeed", c."power", c."seats",
    c."fuel", c."engine", c."year", c."pricePerDay", c."isFeatured", c."order",
    c."categoryId", c."createdAt", c."updatedAt"
FROM "Car" c
LEFT JOIN "Brand" b ON b."id" = c."brandId";

DROP TABLE "Car";
ALTER TABLE "new_Car" RENAME TO "Car";
CREATE INDEX "Car_categoryId_idx" ON "Car"("categoryId");

-- Marka cədvəli artıq lazım deyil
DROP TABLE "Brand";

PRAGMA foreign_keys=ON;

-- Şirkət məlumatlarına xəritə linki
ALTER TABLE "CompanyInfo" ADD COLUMN "mapLink" TEXT NOT NULL DEFAULT '';
