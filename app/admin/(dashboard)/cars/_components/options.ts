import { prisma } from "@/lib/prisma";

/** Avtomobil formu üçün kateqoriya siyahısı və mövcud marka adları. */
export async function getCarFormOptions() {
  const [categories, cars] = await Promise.all([
    prisma.category.findMany({ orderBy: [{ order: "asc" }, { nameAz: "asc" }] }),
    prisma.car.findMany({ select: { brand: true }, distinct: ["brand"], orderBy: { brand: "asc" } }),
  ]);

  return {
    categories: categories.map((category) => ({
      value: category.id,
      label: category.nameAz,
    })),
    brandSuggestions: cars.map((car) => car.brand).filter(Boolean),
  };
}
