import Link from "next/link";
import { Pencil, Plus, Star } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { deleteCar } from "@/app/admin/_actions/cars";
import DeleteButton from "@/app/admin/_components/DeleteButton";
import { EmptyRow, PageHeader } from "@/app/admin/_components/ui";

export default async function AdminCarsPage() {
  const cars = await prisma.car.findMany({
    orderBy: [{ order: "asc" }, { id: "desc" }],
    include: { category: true },
  });

  return (
    <div>
      <PageHeader
        title="Avtomobillər"
        subtitle={`Cəmi ${cars.length} avtomobil`}
        action={
          <Link
            href="/admin/cars/new"
            className="flex items-center gap-2 bg-[#D4AF37] text-black font-bold text-sm px-4 py-2.5 rounded-lg hover:bg-[#D4AF37]/90 transition-colors"
          >
            <Plus size={16} /> Yeni Avtomobil
          </Link>
        }
      />

      <div className="bg-[#121212] border border-white/10 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-left text-gray-500 text-xs uppercase tracking-wider">
              <th className="px-6 py-4 font-medium">Avtomobil</th>
              <th className="px-6 py-4 font-medium">Marka</th>
              <th className="px-6 py-4 font-medium">Kateqoriya</th>
              <th className="px-6 py-4 font-medium">Günlük qiymət</th>
              <th className="px-6 py-4 font-medium text-right">Əməliyyat</th>
            </tr>
          </thead>
          <tbody>
            {cars.map((car) => (
              <tr
                key={car.id}
                className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-10 rounded-md bg-black/40 overflow-hidden shrink-0 flex items-center justify-center">
                      {car.image ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={car.image}
                          alt={car.modelAz}
                          className="w-full h-full object-contain p-1"
                        />
                      ) : (
                        <span className="text-[10px] text-gray-600">yoxdur</span>
                      )}
                    </div>
                    <span className="text-white font-medium flex items-center gap-2">
                      {car.modelAz}
                      {car.isFeatured && (
                        <span title="Ana səhifədə göstərilir" className="flex items-center">
                          <Star size={13} className="text-[#D4AF37] fill-[#D4AF37]" />
                        </span>
                      )}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-400">{car.brand || "—"}</td>
                <td className="px-6 py-4 text-gray-400">{car.category.nameAz}</td>
                <td className="px-6 py-4 text-white font-medium">{car.pricePerDay}₼</td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <Link
                      href={`/admin/cars/${car.id}`}
                      className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors"
                      title="Redaktə et"
                    >
                      <Pencil size={16} />
                    </Link>
                    <DeleteButton
                      action={deleteCar.bind(null, car.id)}
                      confirmText={`"${car.modelAz}" silinsin?`}
                    />
                  </div>
                </td>
              </tr>
            ))}

            {cars.length === 0 && (
              <EmptyRow colSpan={5} message="Hələ avtomobil əlavə edilməyib." />
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
