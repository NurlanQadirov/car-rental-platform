"use client";

import { useActionState } from "react";
import ImageUpload from "@/app/admin/_components/ImageUpload";
import MultiLangField, { type LangValues } from "@/app/admin/_components/MultiLangField";
import {
  Card,
  CheckboxField,
  ComboField,
  Field,
  FormActions,
  FormError,
  SelectField,
} from "@/app/admin/_components/ui";
import type { ActionState } from "@/lib/form";

export type CarFormValues = {
  image: string;
  model: LangValues;
  /** URL slug-ı — hər dil üçün ayrıca. Boş buraxılsa modeldən yaradılır. */
  slug: LangValues;
  desc: LangValues;
  maxSpeed: string;
  power: string;
  seats: number;
  fuel: string;
  engine: string;
  year: string;
  pricePerDay: number;
  isFeatured: boolean;
  order: number;
  brand: string;
  categoryId: number;
};

export default function CarForm({
  action,
  values,
  brandSuggestions,
  categories,
  submitLabel,
}: {
  action: (state: ActionState, formData: FormData) => Promise<ActionState>;
  values?: Partial<CarFormValues>;
  /** Mövcud markalar — xanada təklif kimi görünür, yenisini də yazmaq olar. */
  brandSuggestions: string[];
  categories: { value: number; label: string }[];
  submitLabel?: string;
}) {
  const [state, formAction] = useActionState(action, {});

  return (
    <form action={formAction} className="max-w-3xl space-y-4">
      <FormError message={state.error} />

      {/* ------------------------------ Əsas məlumatlar ----------------------------- */}
      <Card title="Əsas məlumatlar">
        <ImageUpload
          label="Avtomobilin şəkli"
          name="image"
          defaultValue={values?.image}
          required
          hint="Şəffaf fonlu PNG saytda ən yaxşı görünür."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <ComboField
            label="Marka"
            name="brand"
            suggestions={brandSuggestions}
            defaultValue={values?.brand}
            placeholder="Mercedes"
            required
            hint="Mövcud markalardan seçin və ya yenisini yazın."
          />
          <SelectField
            label="Kateqoriya"
            name="categoryId"
            options={categories}
            defaultValue={values?.categoryId}
            placeholder="Kateqoriya seçin..."
            required
          />
        </div>

        <MultiLangField
          label="Model"
          name="model"
          values={values?.model}
          placeholder="Mercedes-Benz G63 AMG"
          required
        />


        <MultiLangField
          label="URL slug"
          name="slug"
          values={values?.slug}
          placeholder="mercedes-benz-g63-amg"
          hint="Bənddə URL belə görünür: /az/... . Boş buraxılsa model adı əsasında avtomatik yaradılır. Yalnız kiçik latin hərf, rəqəm və defis. DƎYİŞDİRSƎNİZ KÖHNƎ ÜNVAN 301 ilə yenisinə yönləndiriləcək."
        />

        <MultiLangField
          label="Qısa təsvir"
          name="desc"
          values={values?.desc}
          variant="textarea"
          placeholder="Güc və statusun simvolu."
          rows={3}
        />
      </Card>

      {/* --------------------------- Texniki göstəricilər --------------------------- */}
      <Card title="Texniki göstəricilər">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          <Field
            label="Maks. sürət"
            name="maxSpeed"
            defaultValue={values?.maxSpeed}
            placeholder="240 km/h"
          />
          <Field label="At gücü" name="power" defaultValue={values?.power} placeholder="585 at" />
          <Field
            label="Oturacaq sayı"
            name="seats"
            type="number"
            defaultValue={values?.seats ?? 4}
          />
          <Field label="Yanacaq" name="fuel" defaultValue={values?.fuel} placeholder="Petrol" />
          <Field label="Mühərrik" name="engine" defaultValue={values?.engine} placeholder="4.0L V8" />
          <Field label="Buraxılış ili" name="year" defaultValue={values?.year} placeholder="2024" />
        </div>
      </Card>

      {/* ----------------------------- Qiymət və göstərmə ---------------------------- */}
      <Card title="Qiymət və göstərmə">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field
            label="Günlük qiymət (₼)"
            name="pricePerDay"
            type="number"
            defaultValue={values?.pricePerDay ?? 0}
            placeholder="450"
            required
          />
          <Field
            label="Sıra"
            name="order"
            type="number"
            defaultValue={values?.order ?? 0}
            hint="Kiçik rəqəm əvvəldə göstərilir."
          />
        </div>

        <CheckboxField
          label="Ana səhifədə göstər"
          name="isFeatured"
          defaultChecked={values?.isFeatured}
          hint="Seçilsə, avtomobil ana səhifədəki 'Populyar avtomobillər' bölməsində görünür."
        />
      </Card>

      <FormActions cancelHref="/admin/cars" submitLabel={submitLabel} />
    </form>
  );
}
