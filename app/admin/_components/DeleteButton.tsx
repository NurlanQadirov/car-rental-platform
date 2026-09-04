"use client";

import { Trash2 } from "lucide-react";

export default function DeleteButton({
  action,
  confirmText = "Silmək istədiyinizə əminsiniz?",
}: {
  action: () => Promise<void>;
  confirmText?: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(confirmText)) {
          e.preventDefault();
        }
      }}
    >
      <button
        type="submit"
        className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
        title="Sil"
      >
        <Trash2 size={16} />
      </button>
    </form>
  );
}
