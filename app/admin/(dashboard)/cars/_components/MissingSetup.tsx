import Link from "next/link";

/**
 * Avtomobil əlavə etmək üçün ən azı bir kateqoriya lazımdır.
 * Yoxdursa, boş dropdown-lu forma göstərmək əvəzinə istiqamət veririk.
 */
export default function MissingSetup() {
  return (
    <div className="max-w-2xl bg-[#121212] border border-white/10 rounded-2xl p-8">
      <p className="text-white font-medium mb-2">Əvvəlcə bir addım qalıb</p>
      <p className="text-gray-500 text-sm mb-6">
        Avtomobil əlavə etmək üçün ən azı bir kateqoriya olmalıdır.
      </p>

      <Link
        href="/admin/categories/new"
        className="inline-block bg-[#D4AF37] text-black font-bold text-sm px-4 py-2.5 rounded-lg hover:bg-[#D4AF37]/90 transition-colors"
      >
        Kateqoriya əlavə et
      </Link>
    </div>
  );
}
