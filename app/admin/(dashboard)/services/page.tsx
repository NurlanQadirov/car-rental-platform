import Link from "next/link";
import { Pencil, Plus } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { deleteService } from "@/app/admin/_actions/services";
import DeleteButton from "@/app/admin/_components/DeleteButton";
import { EmptyRow, PageHeader } from "@/app/admin/_components/ui";

export default async function AdminServicesPage() {
  const services = await prisma.service.findMany({
    orderBy: [{ order: "asc" }, { id: "asc" }],
  });

  return (
    <div>
      <PageHeader
        title="Xidmətlər"
        subtitle={`Cəmi ${services.length} xidmət`}
        action={
          <Link
            href="/admin/services/new"
            className="flex items-center gap-2 bg-[#D4AF37] text-black font-bold text-sm px-4 py-2.5 rounded-lg hover:bg-[#D4AF37]/90 transition-colors"
          >
            <Plus size={16} /> Yeni Xidmət
          </Link>
        }
      />

      <div className="bg-[#121212] border border-white/10 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-left text-gray-500 text-xs uppercase tracking-wider">
              <th className="px-6 py-4 font-medium">İkon</th>
              <th className="px-6 py-4 font-medium">Başlıq (AZ)</th>
              <th className="px-6 py-4 font-medium">Təsvir (AZ)</th>
              <th className="px-6 py-4 font-medium">Sıra</th>
              <th className="px-6 py-4 font-medium text-right">Əməliyyat</th>
            </tr>
          </thead>
          <tbody>
            {services.map((service) => (
              <tr
                key={service.id}
                className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]"
              >
                <td className="px-6 py-4">
                  <code className="text-xs text-[#D4AF37] bg-[#D4AF37]/10 border border-[#D4AF37]/20 rounded px-2 py-1">
                    {service.icon || "—"}
                  </code>
                </td>
                <td className="px-6 py-4 text-white font-medium">{service.titleAz}</td>
                <td className="px-6 py-4 text-gray-400 max-w-sm">
                  <span className="line-clamp-1">{service.descAz || "—"}</span>
                </td>
                <td className="px-6 py-4 text-gray-400">{service.order}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <Link
                      href={`/admin/services/${service.id}`}
                      className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors"
                      title="Redaktə et"
                    >
                      <Pencil size={16} />
                    </Link>
                    <DeleteButton
                      action={deleteService.bind(null, service.id)}
                      confirmText={`"${service.titleAz}" xidməti silinsin?`}
                    />
                  </div>
                </td>
              </tr>
            ))}

            {services.length === 0 && (
              <EmptyRow colSpan={5} message="Hələ xidmət əlavə edilməyib." />
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
