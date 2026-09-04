"use client";

import { useActionState } from "react";
import MultiLangField, { type LangValues } from "@/app/admin/_components/MultiLangField";
import { Card, Field, FormActions, FormError } from "@/app/admin/_components/ui";
import type { ActionState } from "@/lib/form";

export default function CategoryForm({
  action,
  name,
  slug,
  order,
  submitLabel,
}: {
  action: (state: ActionState, formData: FormData) => Promise<ActionState>;
  name?: LangValues;
  /** URL slug-ı — hər dil üçün ayrıca. Boş buraxılsa addan yaradılır. */
  slug?: LangValues;
  order?: number;
  submitLabel?: string;
}) {
  const [state, formAction] = useActionState(action, {});

  return (
    <form action={formAction} className="max-w-2xl space-y-4">
      <Card>
        <FormError message={state.error} />

        <MultiLangField
          label="Kateqoriya adı"
          name="name"
          values={name}
          placeholder="SUV"
          required
        />


        <MultiLangField
          label="URL slug"
          name="slug"
          values={slug}
          placeholder="suv"
          hint="Bənddə URL belə görünür: /az/... . Boş buraxılsa kateqoriya adı əsasında avtomatik yaradılır. Yalnız kiçik latin hərf, rəqəm və defis. DƎYİŞDİRSƎNİZ KÖHNƎ ÜNVAN 301 ilə yenisinə yönləndiriləcək."
        />

        <Field
          label="Sıra"
          name="order"
          type="number"
          defaultValue={order ?? 0}
          hint="Kiçik rəqəm əvvəldə göstərilir."
        />
      </Card>

      <FormActions cancelHref="/admin/categories" submitLabel={submitLabel} />
    </form>
  );
}
