"use client";

import { useRef, useState } from "react";
import { Eye, Pencil } from "lucide-react";

/**
 * Sadə HTML mətn redaktoru — xarici kitabxana tələb etmir.
 *
 * Seçilmiş mətni saytın öz stilinə uyğun teqlərlə əhatə edir, beləliklə
 * bloq yazısı frontend-dəki dizaynla eyni görünür. "Önizləmə" düyməsi
 * nəticəni olduğu kimi göstərir.
 */

const TOOLS: { label: string; title: string; open: string; close: string }[] = [
  {
    label: "H2",
    title: "Başlıq",
    open: '<h2 class="text-2xl font-bold text-white mb-4 mt-8">',
    close: "</h2>",
  },
  {
    label: "¶",
    title: "Abzas",
    open: '<p class="mb-6 text-gray-300 text-lg leading-relaxed">',
    close: "</p>",
  },
  { label: "B", title: "Qalın", open: "<strong>", close: "</strong>" },
  { label: "I", title: "Kursiv", open: "<em>", close: "</em>" },
  {
    label: "• Siyahı",
    title: "Siyahı",
    open: '<ul class="list-disc pl-6 mb-6 text-gray-300 space-y-2"><li>',
    close: "</li></ul>",
  },
];

export default function RichTextEditor({
  value,
  onChange,
  placeholder,
  rows = 12,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [preview, setPreview] = useState(false);

  function wrapSelection(open: string, close: string) {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const { selectionStart, selectionEnd } = textarea;
    const selected = value.slice(selectionStart, selectionEnd);
    const next =
      value.slice(0, selectionStart) + open + selected + close + value.slice(selectionEnd);

    onChange(next);

    // Kursoru əhatə edilmiş mətnin sonuna qaytarırıq
    requestAnimationFrame(() => {
      textarea.focus();
      const caret = selectionStart + open.length + selected.length;
      textarea.setSelectionRange(caret, caret);
    });
  }

  return (
    <div className="border border-white/10 rounded-lg overflow-hidden bg-black/40">
      <div className="flex items-center gap-1 px-2 py-2 border-b border-white/10 bg-white/[0.02]">
        {TOOLS.map((tool) => (
          <button
            key={tool.label}
            type="button"
            title={tool.title}
            onClick={() => wrapSelection(tool.open, tool.close)}
            disabled={preview}
            className="px-2.5 py-1 rounded text-xs font-medium text-gray-400 hover:text-white hover:bg-white/10 transition-colors disabled:opacity-30"
          >
            {tool.label}
          </button>
        ))}

        <button
          type="button"
          onClick={() => setPreview((current) => !current)}
          className="ml-auto flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
        >
          {preview ? <Pencil size={12} /> : <Eye size={12} />}
          {preview ? "Redaktə" : "Önizləmə"}
        </button>
      </div>

      {preview ? (
        <div
          className="p-4 min-h-[200px] prose-invert text-sm"
          dangerouslySetInnerHTML={{ __html: value || "<p class='text-gray-600'>Mətn boşdur.</p>" }}
        />
      ) : (
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          rows={rows}
          className="w-full bg-transparent py-3 px-3 text-sm text-white placeholder:text-gray-600 outline-none resize-y font-mono leading-relaxed"
        />
      )}
    </div>
  );
}
