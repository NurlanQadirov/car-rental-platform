"use client";

import { useState } from "react";
import { LOCALES, LOCALE_LABELS, localeSuffix, type Locale } from "@/lib/i18n";
import RichTextEditor from "./RichTextEditor";

/**
 * 3 dilli mətn sahəsi — AZ / EN / RU tabları ilə.
 *
 * `name="title"` verildikdə forma `titleAz`, `titleEn`, `titleRu` göndərir.
 *
 * Dəyərlər React state-də saxlanılır və gizli input-lar vasitəsilə göndərilir,
 * ona görə tabları dəyişdirdikdə heç bir dilin mətni itmir.
 */

type Variant = "input" | "textarea" | "editor";

export type LangValues = { az: string; en: string; ru: string };

export const emptyLangValues: LangValues = { az: "", en: "", ru: "" };

export default function MultiLangField({
  label,
  name,
  values = emptyLangValues,
  variant = "input",
  placeholder,
  rows = 3,
  required,
  hint,
}: {
  label: string;
  /** Sütun prefiksi: "title" -> titleAz / titleEn / titleRu */
  name: string;
  values?: LangValues;
  variant?: Variant;
  placeholder?: string;
  rows?: number;
  /** Yalnız vizual göstərici + serverdə yoxlanılır (gizli input-lar HTML `required` ilə işləmir). */
  required?: boolean;
  hint?: string;
}) {
  const [active, setActive] = useState<Locale>("az");
  const [state, setState] = useState<LangValues>(values);

  const update = (locale: Locale, value: string) =>
    setState((current) => ({ ...current, [locale]: value }));

  const inputClass =
    "w-full bg-black/40 border border-white/10 rounded-lg py-2.5 px-3 text-sm text-white placeholder:text-gray-600 outline-none focus:border-[#D4AF37]/60 transition-colors";

  return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-2">
        <label className="block text-xs font-medium text-gray-400">
          {label} {required && <span className="text-[#D4AF37]">*</span>}
        </label>

        {/* Dil tabları */}
        <div className="flex items-center gap-1 bg-black/40 border border-white/10 rounded-lg p-0.5">
          {LOCALES.map((locale) => {
            const isActive = active === locale;
            const isEmpty = state[locale].trim() === "";

            return (
              <button
                key={locale}
                type="button"
                onClick={() => setActive(locale)}
                className={`relative px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wider transition-colors ${
                  isActive
                    ? "bg-[#D4AF37] text-black"
                    : "text-gray-500 hover:text-white hover:bg-white/5"
                }`}
              >
                {LOCALE_LABELS[locale]}
                {required && isEmpty && (
                  <span
                    className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-red-500"
                    title="Bu dildə boşdur"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Yalnız aktiv dilin sahəsi görünür */}
      {variant === "editor" ? (
        <RichTextEditor
          value={state[active]}
          onChange={(value) => update(active, value)}
          placeholder={placeholder}
        />
      ) : variant === "textarea" ? (
        <textarea
          value={state[active]}
          onChange={(event) => update(active, event.target.value)}
          placeholder={placeholder}
          rows={rows}
          className={`${inputClass} resize-y`}
        />
      ) : (
        <input
          type="text"
          value={state[active]}
          onChange={(event) => update(active, event.target.value)}
          placeholder={placeholder}
          className={inputClass}
        />
      )}

      {hint && <p className="text-[11px] text-gray-600 mt-1.5">{hint}</p>}

      {/* Formaya göndərilən əsl dəyərlər */}
      {LOCALES.map((locale) => (
        <input
          key={locale}
          type="hidden"
          name={`${name}${localeSuffix(locale)}`}
          value={state[locale]}
        />
      ))}
    </div>
  );
}
