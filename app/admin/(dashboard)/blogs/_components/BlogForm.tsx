"use client";

import { useActionState } from "react";
import ImageUpload from "@/app/admin/_components/ImageUpload";
import MultiLangField, { type LangValues } from "@/app/admin/_components/MultiLangField";
import { Card, Field, FormActions, FormError } from "@/app/admin/_components/ui";
import type { ActionState } from "@/lib/form";

export type BlogFormValues = {
  image: string;
  title: LangValues;
  /** URL slug-ı — hər dil üçün ayrıca. Boş buraxılsa başlıqdan yaradılır. */
  slug: LangValues;
  excerpt: LangValues;
  content: LangValues;
  category: LangValues;
  publishedAt: string; // YYYY-MM-DD
};

export default function BlogForm({
  action,
  values,
  submitLabel,
}: {
  action: (state: ActionState, formData: FormData) => Promise<ActionState>;
  values?: Partial<BlogFormValues>;
  submitLabel?: string;
}) {
  const [state, formAction] = useActionState(action, {});

  return (
    <form action={formAction} className="max-w-3xl space-y-4">
      <FormError message={state.error} />

      <Card title="Məqalə haqqında">
        <ImageUpload
          label="Şəkil"
          name="image"
          defaultValue={values?.image}
          required
          hint="Kartlarda və məqalənin başında görünür."
        />

        <MultiLangField
          label="Başlıq"
          name="title"
          values={values?.title}
          placeholder="Bakıda Avtomobil İcarəsi..."
          required
        />


        <MultiLangField
          label="URL slug"
          name="slug"
          values={values?.slug}
          placeholder="bakida-avtomobil-icaresi"
          hint="Bənddə URL belə görünür: /az/... . Boş buraxılsa başlıq əsasında avtomatik yaradılır. Yalnız kiçik latin hərf, rəqəm və defis. DƎYİŞDİRSƎNİZ KÖHNƎ ÜNVAN 301 ilə yenisinə yönləndiriləcək."
        />

        <MultiLangField
          label="Qısa təsvir"
          name="excerpt"
          values={values?.excerpt}
          variant="textarea"
          rows={3}
          placeholder="Siyahıda görünən bir-iki cümlə."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <MultiLangField
            label="Etiket"
            name="category"
            values={values?.category}
            placeholder="Məsləhət"
            hint="Məqalə kartının üzərində görünən kiçik yazı."
          />
          <Field
            label="Tarix"
            name="publishedAt"
            type="date"
            defaultValue={values?.publishedAt}
            required
          />
        </div>
      </Card>

      <Card title="Əsas mətn" description="Hər dil üçün ayrıca yazılır.">
        <MultiLangField
          label="Mətn"
          name="content"
          values={values?.content}
          variant="editor"
          placeholder="<p>Məqalənin mətni...</p>"
          required
        />
      </Card>

      <FormActions cancelHref="/admin/blogs" submitLabel={submitLabel} />
    </form>
  );
}
