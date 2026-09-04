import Link from "next/link";
import { Pencil, Plus } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { deleteCategory } from "@/app/admin/_actions/categories";
import DeleteButton from "@/app/admin/_components/DeleteButton";
import { EmptyRow, FormError, PageHeader } from "@/app/admin/_components/ui";
import { stripTags } from "@/lib/sanitize";

export default async function CategoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  /*
   * `?error=` URL-dən gəlir. React mətni avtomatik escape edir (XSS yoxdur),
   * lakin hazırlanmış link ilə admin panelə saxta/uzun mesaj yerləşdirmək
   * mümkündür — ona görə teqlər silinir və uzunluq məhdudlaşdırılır.
   */
  const { error: rawError } = await searchParams;
  const error =
    typeof rawError === "string" ? stripTags(rawError).slice(0, 300) : undefined;
  const categories = await prisma.category.findMany({
    orderBy: [{ order: "asc" }, { id: "asc" }],
    include: { _count: { select: { cars: true } } },
  });

  return (
    <div>
      <PageHeader
        title="Kateqoriyalar"
        subtitle={`Cəmi ${categories.length} kateqoriya`}
        action={
          <Link
            href="/admin/categories/new"
            className="flex items-center gap-2 bg-[#D4AF37] text-black font-bold text-sm px-4 py-2.5 rounded-lg hover:bg-[#D4AF37]/90 transition-colors"
          >
            <Plus size={16} /> Yeni Kateqoriya
          </Link>
        }
      />

      {error && (
        <div className="mb-6 max-w-2xl">
          <FormError message={error} />
        </div>
      )}

      <div className="bg-[#121212] border border-white/10 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-left text-gray-500 text-xs uppercase tracking-wider">
              <th className="px-6 py-4 font-medium">AZ</th>
              <th className="px-6 py-4 font-medium">EN</th>
              <th className="px-6 py-4 font-medium">RU</th>
              <th className="px-6 py-4 font-medium">Avtomobil sayı</th>
              <th className="px-6 py-4 font-medium text-right">Əməliyyat</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr
                key={category.id}
                className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]"
              >
                <td className="px-6 py-4 text-white font-medium">{category.nameAz}</td>
                <td className="px-6 py-4 text-gray-400">{category.nameEn}</td>
                <td className="px-6 py-4 text-gray-400">{category.nameRu}</td>
                <td className="px-6 py-4 text-gray-400">{category._count.cars}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <Link
                      href={`/admin/categories/${category.id}`}
                      className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors"
                      title="Redaktə et"
                    >
                      <Pencil size={16} />
                    </Link>
                    <DeleteButton
                      action={deleteCategory.bind(null, category.id)}
                      confirmText={`"${category.nameAz}" kateqoriyası silinsin?`}
                    />
                  </div>
                </td>
              </tr>
            ))}

            {categories.length === 0 && (
              <EmptyRow colSpan={5} message="Hələ kateqoriya əlavə edilməyib." />
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
