import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { parseId } from "@/lib/params";
import { updateBlog } from "@/app/admin/_actions/blogs";
import { PageHeader } from "@/app/admin/_components/ui";
import { trAll } from "@/lib/i18n";
import BlogForm from "../_components/BlogForm";

export default async function EditBlogPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Yanlış formatlı id (məs. "abc", "1e999") Prisma-ya çatmadan 404 verir.
  const numericId = parseId(id);
  if (numericId === null) notFound();
  const blog = await prisma.blog.findUnique({ where: { id: numericId } });

  if (!blog) notFound();

  return (
    <div>
      <PageHeader title="Məqaləni Redaktə Et" subtitle={blog.titleAz} />
      <BlogForm
        action={updateBlog.bind(null, blog.id)}
        values={{
          image: blog.image,
          title: trAll(blog, "title"),
          slug: trAll(blog, "slug"),
          excerpt: trAll(blog, "excerpt"),
          content: trAll(blog, "content"),
          category: trAll(blog, "category"),
          publishedAt: blog.publishedAt.toISOString().slice(0, 10),
        }}
        submitLabel="Yadda saxla"
      />
    </div>
  );
}
