import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { parseId } from "@/lib/params";
import { updateCategory } from "@/app/admin/_actions/categories";
import { PageHeader } from "@/app/admin/_components/ui";
import { trAll } from "@/lib/i18n";
import CategoryForm from "../_components/CategoryForm";

export default async function EditCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Yanlış formatlı id (məs. "abc", "1e999") Prisma-ya çatmadan 404 verir.
  const numericId = parseId(id);
  if (numericId === null) notFound();
  const category = await prisma.category.findUnique({ where: { id: numericId } });

  if (!category) notFound();

  return (
    <div>
      <PageHeader title="Kateqoriyanı Redaktə Et" subtitle={category.nameAz} />
      <CategoryForm
        action={updateCategory.bind(null, category.id)}
        name={trAll(category, "name")}
        slug={trAll(category, "slug")}
        order={category.order}
        submitLabel="Yadda saxla"
      />
    </div>
  );
}
