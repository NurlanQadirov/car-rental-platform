"use client";

import { useActionState } from "react";
import MultiLangField, { type LangValues } from "@/app/admin/_components/MultiLangField";
import { Card, Field, FormActions, FormError } from "@/app/admin/_components/ui";
import type { ActionState } from "@/lib/form";

export type FaqFormValues = {
  question: LangValues;
  answer: LangValues;
  order: number;
};

export default function FaqForm({
  action,
  values,
  submitLabel,
}: {
  action: (state: ActionState, formData: FormData) => Promise<ActionState>;
  values?: Partial<FaqFormValues>;
  submitLabel?: string;
}) {
  const [state, formAction] = useActionState(action, {});

  return (
    <form action={formAction} className="max-w-2xl space-y-4">
      <FormError message={state.error} />

      <Card>
        <MultiLangField
          label="Sual"
          name="question"
          values={values?.question}
          placeholder="İcarə üçün hansı sənədlər lazımdır?"
          required
        />

        <MultiLangField
          label="Cavab"
          name="answer"
          values={values?.answer}
          variant="textarea"
          rows={5}
          placeholder="Sadəcə şəxsiyyət vəsiqəsi və sürücülük vəsiqəsi kifayətdir."
          required
        />

        <Field
          label="Sıra"
          name="order"
          type="number"
          defaultValue={values?.order ?? 0}
          hint="Kiçik rəqəm əvvəldə göstərilir."
        />
      </Card>

      <FormActions cancelHref="/admin/faqs" submitLabel={submitLabel} />
    </form>
  );
}
