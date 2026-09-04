import { createBlog } from "@/app/admin/_actions/blogs";
import { PageHeader } from "@/app/admin/_components/ui";
import BlogForm from "../_components/BlogForm";

export default function NewBlogPage() {
  const today = new Date().toISOString().slice(0, 10);

  return (
    <div>
      <PageHeader title="Yeni Məqalə" subtitle="Məzmunu 3 dildə doldurun" />
      <BlogForm
        action={createBlog}
        values={{ publishedAt: today }}
        submitLabel="Yadda saxla"
      />
    </div>
  );
}
