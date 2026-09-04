"use client";

import { useRef, useState, useTransition } from "react";
import { ImageIcon, Loader2, Upload, X } from "lucide-react";
import { uploadImage } from "@/app/admin/_actions/upload";

/**
 * Şəkil yükləmə sahəsi.
 *
 * Fayl seçildikdə server action-a göndərilir, qayıdan yol (`/uploads/...`)
 * gizli input-da saxlanılır. Hazır link (URL) də əl ilə yazıla bilər —
 * mövcud avtomobil şəkilləri xarici linklərlə gəldiyi üçün bu variant saxlanılıb.
 */
export default function ImageUpload({
  label,
  name,
  defaultValue = "",
  hint,
  required,
  textPlaceholder = "və ya şəklin linkini yazın: https://...",
}: {
  label: string;
  name: string;
  defaultValue?: string;
  hint?: string;
  required?: boolean;
  /** Sərbəst mətn sahəsinin placeholder-i (məs. ikon adı da qəbul edilirsə). */
  textPlaceholder?: string;
}) {
  const [value, setValue] = useState(defaultValue);
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Dəyər şəkil yoludur, yoxsa sadəcə ad (məs. "ShieldCheck")?
  const isImagePath = /^(https?:\/\/|\/)/.test(value);

  function handleFile(file: File) {
    setError(undefined);

    const formData = new FormData();
    formData.append("file", file);

    startTransition(async () => {
      const result = await uploadImage(formData);
      if (result.error) setError(result.error);
      else if (result.url) setValue(result.url);
    });
  }

  return (
    <div>
      <label className="block text-xs font-medium text-gray-400 mb-2">
        {label} {required && <span className="text-[#D4AF37]">*</span>}
      </label>

      <div className="flex items-start gap-4">
        {/* Önizləmə */}
        <div className="relative w-32 h-24 shrink-0 rounded-lg bg-black/40 border border-white/10 overflow-hidden flex items-center justify-center">
          {value ? (
            <>
              {isImagePath ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={value} alt="Önizləmə" className="w-full h-full object-contain p-1.5" />
              ) : (
                <span className="px-2 text-[11px] text-[#D4AF37] text-center break-all">{value}</span>
              )}
              <button
                type="button"
                onClick={() => setValue("")}
                title="Şəkli sil"
                className="absolute top-1 right-1 w-5 h-5 flex items-center justify-center rounded bg-black/70 text-gray-300 hover:text-red-400 transition-colors"
              >
                <X size={12} />
              </button>
            </>
          ) : (
            <ImageIcon size={22} className="text-gray-700" />
          )}

          {pending && (
            <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
              <Loader2 size={18} className="text-[#D4AF37] animate-spin" />
            </div>
          )}
        </div>

        <div className="flex-1 space-y-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={pending}
            className="flex items-center gap-2 text-sm text-white bg-white/5 border border-white/10 rounded-lg px-4 py-2 hover:bg-white/10 transition-colors disabled:opacity-50"
          >
            <Upload size={15} />
            {pending ? "Yüklənir..." : "Şəkil yüklə"}
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) handleFile(file);
              event.target.value = "";
            }}
          />

          <input
            type="text"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder={textPlaceholder}
            className="w-full bg-black/40 border border-white/10 rounded-lg py-2 px-3 text-xs text-gray-300 placeholder:text-gray-600 outline-none focus:border-[#D4AF37]/60 transition-colors"
          />

          {error && <p className="text-xs text-red-400">{error}</p>}
          {hint && !error && <p className="text-[11px] text-gray-600">{hint}</p>}
        </div>
      </div>

      <input type="hidden" name={name} value={value} />
    </div>
  );
}
