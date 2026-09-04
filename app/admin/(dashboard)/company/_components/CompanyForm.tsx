"use client";

import { useActionState } from "react";
import { CheckCircle2 } from "lucide-react";
import MultiLangField, { type LangValues } from "@/app/admin/_components/MultiLangField";
import { Card, Field, FormError, SubmitButton } from "@/app/admin/_components/ui";
import type { ActionState } from "@/lib/form";

export type CompanyFormValues = {
  yearsExperience: number;
  happyClients: number;
  totalCars: number;
  whatsapp: string;
  phone: string;
  email: string;
  address: LangValues;
  mapLink: string;
  facebook: string;
  instagram: string;
  linkedin: string;
  tiktok: string;
  youtube: string;
};

export default function CompanyForm({
  action,
  values,
}: {
  action: (state: ActionState, formData: FormData) => Promise<ActionState>;
  values: CompanyFormValues;
}) {
  const [state, formAction] = useActionState(action, {});

  return (
    <form action={formAction} className="max-w-3xl space-y-4">
      <FormError message={state.error} />

      {state.success && (
        <p className="flex items-center gap-2 text-sm text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-3 py-2.5">
          <CheckCircle2 size={16} />
          Məlumatlar yadda saxlanıldı.
        </p>
      )}

      {/* --------------------------- Haqqımızda rəqəmləri --------------------------- */}
      <Card
        title="Haqqımızda rəqəmləri"
        description="Saytdakı 'Haqqımızda' bölməsində göstərilən statistika."
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Field
            label="İş təcrübəsi (il)"
            name="yearsExperience"
            type="number"
            defaultValue={values.yearsExperience}
          />
          <Field
            label="Müştəri sayı"
            name="happyClients"
            type="number"
            defaultValue={values.happyClients}
          />
          <Field
            label="Maşın sayı"
            name="totalCars"
            type="number"
            defaultValue={values.totalCars}
          />
        </div>
      </Card>

      {/* ----------------------------- Əlaqə məlumatları ---------------------------- */}
      <Card title="Əlaqə məlumatları">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field
            label="WhatsApp nömrəsi"
            name="whatsapp"
            type="tel"
            defaultValue={values.whatsapp}
            placeholder="+994501234567"
            hint="Beynəlxalq formatda — WhatsApp linki bu nömrədən qurulur."
          />
          <Field
            label="Əlaqə nömrəsi"
            name="phone"
            type="tel"
            defaultValue={values.phone}
            placeholder="+994501234567"
          />
        </div>

        <Field
          label="Email"
          name="email"
          type="email"
          defaultValue={values.email}
          placeholder="info@rentcarbaku.az"
        />

        <MultiLangField
          label="Ünvan"
          name="address"
          values={values.address}
          variant="textarea"
          rows={2}
          placeholder="Port Baku Towers, Neftçilər pr. 153"
        />

        <Field
          label="Xəritə linki"
          name="mapLink"
          type="url"
          defaultValue={values.mapLink}
          placeholder="https://maps.google.com/..."
          hint="Google Maps-də ünvanı tapıb 'Paylaş' linkini bura yapışdırın."
        />
      </Card>

      {/* ------------------------------- Sosial media ------------------------------- */}
      <Card title="Sosial media linkləri" description="Boş buraxılan link saytda göstərilmir.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Field
            label="Facebook"
            name="facebook"
            type="url"
            defaultValue={values.facebook}
            placeholder="https://facebook.com/..."
          />
          <Field
            label="Instagram"
            name="instagram"
            type="url"
            defaultValue={values.instagram}
            placeholder="https://instagram.com/..."
          />
          <Field
            label="LinkedIn"
            name="linkedin"
            type="url"
            defaultValue={values.linkedin}
            placeholder="https://linkedin.com/company/..."
          />
          <Field
            label="TikTok"
            name="tiktok"
            type="url"
            defaultValue={values.tiktok}
            placeholder="https://tiktok.com/@..."
          />
          <Field
            label="YouTube"
            name="youtube"
            type="url"
            defaultValue={values.youtube}
            placeholder="https://youtube.com/@..."
          />
        </div>
      </Card>

      <div className="mt-6">
        <SubmitButton />
      </div>
    </form>
  );
}
