"use client";

import { useActionState } from "react";
import MultiLangField, { type LangValues } from "@/app/admin/_components/MultiLangField";
import { Card, Field, FormActions, FormError } from "@/app/admin/_components/ui";
import type { ActionState } from "@/lib/form";

export default function CategoryForm({
  action,
  name,
  order,
  submitLabel,
}: {
  action: (state: ActionState, formData: FormData) => Promise<ActionState>;
  name?: LangValues;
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
