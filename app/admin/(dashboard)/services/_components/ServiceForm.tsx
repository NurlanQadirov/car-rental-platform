"use client";

import { useActionState } from "react";
import ImageUpload from "@/app/admin/_components/ImageUpload";
import MultiLangField, { type LangValues } from "@/app/admin/_components/MultiLangField";
import { Card, Field, FormActions, FormError } from "@/app/admin/_components/ui";
import type { ActionState } from "@/lib/form";

export type ServiceFormValues = {
  icon: string;
  title: LangValues;
  desc: LangValues;
  order: number;
};

export default function ServiceForm({
  action,
  values,
  submitLabel,
}: {
  action: (state: ActionState, formData: FormData) => Promise<ActionState>;
  values?: Partial<ServiceFormValues>;
  submitLabel?: string;
}) {
  const [state, formAction] = useActionState(action, {});

  return (
    <form action={formAction} className="max-w-2xl space-y-4">
      <FormError message={state.error} />

      <Card>
        <ImageUpload
          label="İkon"
          name="icon"
          defaultValue={values?.icon}
          textPlaceholder="ikon adı (ShieldCheck) və ya link"
          hint="İkon şəkli yükləyin, ya da Lucide ikonunun adını yazın: ShieldCheck, MapPin, Clock, Sparkles, Key, Car..."
        />

        <MultiLangField
          label="Başlıq"
          name="title"
          values={values?.title}
          placeholder="Tam Kasko Sığorta"
          required
        />

        <MultiLangField
          label="Qısa təsvir"
          name="desc"
          values={values?.desc}
          variant="textarea"
          rows={3}
          placeholder="Heç bir risk yoxdur..."
        />

        <Field
          label="Sıra"
          name="order"
          type="number"
          defaultValue={values?.order ?? 0}
          hint="Kiçik rəqəm əvvəldə göstərilir."
        />
      </Card>

      <FormActions cancelHref="/admin/services" submitLabel={submitLabel} />
    </form>
  );
}
