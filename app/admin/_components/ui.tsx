"use client";

/**
 * Admin panelin ümumi UI kirpicləri.
 * Bütün modullar (Maşınlar, Bloq, FAQ...) eyni görünüş üçün buradan istifadə edir.
 */

import Link from "next/link";
import { useFormStatus } from "react-dom";
import { Save } from "lucide-react";

/* --------------------------------- Səhifə başlığı --------------------------------- */

export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 mb-8">
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">{title}</h1>
        {subtitle && <p className="text-gray-500 text-sm">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

/* ------------------------------------- Kart ------------------------------------- */

export function Card({
  title,
  description,
  children,
}: {
  title?: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-[#121212] border border-white/10 rounded-2xl p-6">
      {title && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-white uppercase tracking-wider">{title}</h2>
          {description && <p className="text-xs text-gray-500 mt-1">{description}</p>}
        </div>
      )}
      <div className="space-y-5">{children}</div>
    </div>
  );
}

/* ------------------------------------ Etiket ------------------------------------ */

export function Label({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className="block text-xs font-medium text-gray-400 mb-2">
      {children} {required && <span className="text-[#D4AF37]">*</span>}
    </label>
  );
}

const inputClass =
  "w-full bg-black/40 border border-white/10 rounded-lg py-2.5 px-3 text-sm text-white placeholder:text-gray-600 outline-none focus:border-[#D4AF37]/60 transition-colors";

/**
 * Rəqəm xanalarındakı yuxarı/aşağı ox düymələrini (spinner) gizlədir —
 * admin panelin heç bir yerində görünmür.
 */
const noSpinnerClass =
  "[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-inner-spin-button]:m-0";

/* ------------------------------- Adi mətn sahəsi -------------------------------- */

export function Field({
  label,
  name,
  defaultValue,
  placeholder,
  required,
  type = "text",
  hint,
}: {
  label: string;
  name: string;
  defaultValue?: string | number;
  placeholder?: string;
  required?: boolean;
  type?: "text" | "number" | "url" | "email" | "date" | "tel";
  hint?: string;
}) {
  return (
    <div>
      <Label required={required}>{label}</Label>
      <input
        type={type}
        name={name}
        defaultValue={defaultValue}
        placeholder={placeholder}
        required={required}
        className={`${inputClass} ${type === "number" ? noSpinnerClass : ""}`}
      />
      {hint && <p className="text-[11px] text-gray-600 mt-1.5">{hint}</p>}
    </div>
  );
}

/* ------------------- Yaz və ya hazır variantdan seç (marka üçün) ------------------ */

export function ComboField({
  label,
  name,
  suggestions,
  defaultValue,
  placeholder,
  required,
  hint,
}: {
  label: string;
  name: string;
  /** Mövcud dəyərlər — xanaya klikləyəndə siyahı kimi görünür. */
  suggestions: string[];
  defaultValue?: string;
  placeholder?: string;
  required?: boolean;
  hint?: string;
}) {
  const listId = `${name}-suggestions`;

  return (
    <div>
      <Label required={required}>{label}</Label>
      <input
        type="text"
        name={name}
        list={listId}
        defaultValue={defaultValue}
        placeholder={placeholder}
        required={required}
        autoComplete="off"
        className={inputClass}
      />
      <datalist id={listId}>
        {suggestions.map((suggestion) => (
          <option key={suggestion} value={suggestion} />
        ))}
      </datalist>
      {hint && <p className="text-[11px] text-gray-600 mt-1.5">{hint}</p>}
    </div>
  );
}

/* --------------------------------- Uzun mətn ---------------------------------- */

export function TextArea({
  label,
  name,
  defaultValue,
  placeholder,
  rows = 3,
  required,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  placeholder?: string;
  rows?: number;
  required?: boolean;
}) {
  return (
    <div>
      <Label required={required}>{label}</Label>
      <textarea
        name={name}
        defaultValue={defaultValue}
        placeholder={placeholder}
        rows={rows}
        required={required}
        className={`${inputClass} resize-y`}
      />
    </div>
  );
}

/* ------------------------- Relyasion sahələr üçün dropdown ------------------------ */

export function SelectField({
  label,
  name,
  options,
  defaultValue,
  required,
  placeholder = "Seçin...",
}: {
  label: string;
  name: string;
  options: { value: string | number; label: string }[];
  defaultValue?: string | number;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <Label required={required}>{label}</Label>
      <select
        name={name}
        defaultValue={defaultValue ?? ""}
        required={required}
        className={`${inputClass} appearance-none cursor-pointer`}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value} className="bg-[#121212]">
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

/* ------------------------------------ Checkbox ---------------------------------- */

export function CheckboxField({
  label,
  name,
  defaultChecked,
  hint,
}: {
  label: string;
  name: string;
  defaultChecked?: boolean;
  hint?: string;
}) {
  return (
    <label className="flex items-start gap-3 cursor-pointer">
      <input
        type="checkbox"
        name={name}
        value="on"
        defaultChecked={defaultChecked}
        className="mt-0.5 w-4 h-4 accent-[#D4AF37] cursor-pointer"
      />
      <span>
        <span className="block text-sm text-white">{label}</span>
        {hint && <span className="block text-[11px] text-gray-600 mt-0.5">{hint}</span>}
      </span>
    </label>
  );
}

/* --------------------------------- Xəta mesajı --------------------------------- */

export function FormError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2.5">
      {message}
    </p>
  );
}

/* ------------------------------ Yadda saxla düyməsi ----------------------------- */

export function SubmitButton({ label = "Yadda saxla" }: { label?: string }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="flex items-center gap-2 bg-[#D4AF37] text-black font-bold text-sm px-5 py-2.5 rounded-lg hover:bg-[#D4AF37]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <Save size={16} />
      {pending ? "Saxlanılır..." : label}
    </button>
  );
}

/** Formun altındakı "Yadda saxla" + "Ləğv et" cütlüyü. */
export function FormActions({
  cancelHref,
  submitLabel,
}: {
  cancelHref: string;
  submitLabel?: string;
}) {
  return (
    <div className="flex items-center gap-3 mt-6">
      <SubmitButton label={submitLabel} />
      <Link
        href={cancelHref}
        className="text-sm text-gray-400 hover:text-white px-5 py-2.5 transition-colors"
      >
        Ləğv et
      </Link>
    </div>
  );
}

/* ------------------------------- Boş siyahı mesajı ------------------------------ */

export function EmptyRow({ colSpan, message }: { colSpan: number; message: string }) {
  return (
    <tr>
      <td colSpan={colSpan} className="px-6 py-12 text-center text-gray-500 text-sm">
        {message}
      </td>
    </tr>
  );
}
