import Link from "next/link";
import { Pencil, Plus } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { deleteBlog } from "@/app/admin/_actions/blogs";
import DeleteButton from "@/app/admin/_components/DeleteButton";
import { EmptyRow, PageHeader } from "@/app/admin/_components/ui";

export default async function AdminBlogsPage() {
  const blogs = await prisma.blog.findMany({ orderBy: { publishedAt: "desc" } });

  return (
    <div>
      <PageHeader
        title="Bloq"
        subtitle={`Cəmi ${blogs.length} məqalə`}
        action={
          <Link
            href="/admin/blogs/new"
            className="flex items-center gap-2 bg-[#D4AF37] text-black font-bold text-sm px-4 py-2.5 rounded-lg hover:bg-[#D4AF37]/90 transition-colors"
          >
            <Plus size={16} /> Yeni Məqalə
          </Link>
        }
      />

      <div className="bg-[#121212] border border-white/10 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-left text-gray-500 text-xs uppercase tracking-wider">
              <th className="px-6 py-4 font-medium">Məqalə</th>
              <th className="px-6 py-4 font-medium">Etiket</th>
              <th className="px-6 py-4 font-medium">Tarix</th>
              <th className="px-6 py-4 font-medium text-right">Əməliyyat</th>
            </tr>
          </thead>
          <tbody>
            {blogs.map((blog) => (
              <tr
                key={blog.id}
                className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-11 rounded-md bg-black/40 overflow-hidden shrink-0 flex items-center justify-center">
                      {blog.image ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={blog.image}
                          alt={blog.titleAz}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-[10px] text-gray-600">yoxdur</span>
                      )}
                    </div>
                    <span className="text-white font-medium line-clamp-2 max-w-md">
                      {blog.titleAz}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-400">{blog.categoryAz || "—"}</td>
                <td className="px-6 py-4 text-gray-400 whitespace-nowrap">
                  {blog.publishedAt.toLocaleDateString("az-AZ")}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <Link
                      href={`/admin/blogs/${blog.id}`}
                      className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors"
                      title="Redaktə et"
                    >
                      <Pencil size={16} />
                    </Link>
                    <DeleteButton
                      action={deleteBlog.bind(null, blog.id)}
                      confirmText={`"${blog.titleAz}" məqaləsi silinsin?`}
                    />
                  </div>
                </td>
              </tr>
            ))}

            {blogs.length === 0 && (
              <EmptyRow colSpan={4} message="Hələ məqalə əlavə edilməyib." />
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
