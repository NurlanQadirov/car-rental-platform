import Link from "next/link";
import { Pencil, Plus } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { deleteFaq } from "@/app/admin/_actions/faqs";
import DeleteButton from "@/app/admin/_components/DeleteButton";
import { EmptyRow, PageHeader } from "@/app/admin/_components/ui";

export default async function AdminFaqsPage() {
  const faqs = await prisma.faq.findMany({ orderBy: [{ order: "asc" }, { id: "asc" }] });

  return (
    <div>
      <PageHeader
        title="FAQ"
        subtitle={`Cəmi ${faqs.length} sual`}
        action={
          <Link
            href="/admin/faqs/new"
            className="flex items-center gap-2 bg-[#D4AF37] text-black font-bold text-sm px-4 py-2.5 rounded-lg hover:bg-[#D4AF37]/90 transition-colors"
          >
            <Plus size={16} /> Yeni Sual
          </Link>
        }
      />

      <div className="bg-[#121212] border border-white/10 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-left text-gray-500 text-xs uppercase tracking-wider">
              <th className="px-6 py-4 font-medium">Sual (AZ)</th>
              <th className="px-6 py-4 font-medium">Cavab (AZ)</th>
              <th className="px-6 py-4 font-medium">Sıra</th>
              <th className="px-6 py-4 font-medium text-right">Əməliyyat</th>
            </tr>
          </thead>
          <tbody>
            {faqs.map((faq) => (
              <tr
                key={faq.id}
                className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]"
              >
                <td className="px-6 py-4 text-white font-medium max-w-sm">
                  <span className="line-clamp-2">{faq.questionAz}</span>
                </td>
                <td className="px-6 py-4 text-gray-400 max-w-md">
                  <span className="line-clamp-2">{faq.answerAz}</span>
                </td>
                <td className="px-6 py-4 text-gray-400">{faq.order}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <Link
                      href={`/admin/faqs/${faq.id}`}
                      className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors"
                      title="Redaktə et"
                    >
                      <Pencil size={16} />
                    </Link>
                    <DeleteButton
                      action={deleteFaq.bind(null, faq.id)}
                      confirmText="Bu sual silinsin?"
                    />
                  </div>
                </td>
              </tr>
            ))}

            {faqs.length === 0 && <EmptyRow colSpan={4} message="Hələ sual əlavə edilməyib." />}
          </tbody>
        </table>
      </div>
    </div>
  );
}
