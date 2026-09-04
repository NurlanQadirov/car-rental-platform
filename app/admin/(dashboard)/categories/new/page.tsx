import { createCategory } from "@/app/admin/_actions/categories";
import { PageHeader } from "@/app/admin/_components/ui";
import CategoryForm from "../_components/CategoryForm";

export default function NewCategoryPage() {
  return (
    <div>
      <PageHeader title="Yeni Kateqoriya" subtitle="Adı 3 dildə doldurun" />
      <CategoryForm action={createCategory} submitLabel="Yadda saxla" />
    </div>
  );
}
