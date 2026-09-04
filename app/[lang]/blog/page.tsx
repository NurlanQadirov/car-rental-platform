import type { Metadata } from "next";

import { getDictionary } from "@/get-dictionary";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import JsonLd from "@/app/components/JsonLd";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Tag } from "lucide-react";
import { getBlogs, getContentTimestamps, getSiteContact } from "@/lib/queries";
import { breadcrumbSchema, blogListSchema, graph, webPageSchema } from "@/lib/schema";
import {
  alternatesFor,
  copy,
  openGraphFor,
  twitterFor,
  type SeoLocale,
} from "@/lib/seo";

/** ISR — bax `app/[lang]/page.tsx`-dəki izah. */
export const revalidate = 3600;

interface BlogPageProps {
  params: Promise<{
    lang: SeoLocale;
  }>;
}

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { lang } = await params;
  const c = copy(lang);

  return {
    title: c.blog.title,
    description: c.blog.description,
    alternates: alternatesFor(lang, "/blog"),
    openGraph: openGraphFor(lang, {
      title: c.blog.title,
      description: c.blog.description,
      path: "/blog",
    }),
    twitter: twitterFor({ title: c.blog.title, description: c.blog.description }),
  };
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const c = copy(lang);

  const [contact, blogs, timestamps] = await Promise.all([
    getSiteContact(lang),
    getBlogs(lang),
    getContentTimestamps(),
  ]);

  return (
    <main className="bg-[#020202] min-h-screen flex flex-col">
      <JsonLd
        id="ld-blog-list"
        data={graph(
          webPageSchema({
            locale: lang,
            path: "/blog",
            name: c.blog.title,
            description: c.blog.description,
            type: "CollectionPage",
            hasBreadcrumb: true,
            dateModified: timestamps.blogs.toISOString(),
          }),
          breadcrumbSchema(lang, [
            { name: c.breadcrumb.home, path: "/" },
            { name: c.breadcrumb.blog, path: "/blog" },
          ]),
          blogListSchema(
            lang,
            blogs.map((blog) => ({
              slug: blog.slug,
              title: blog.title,
              publishedAt: blog.publishedAt,
              image: blog.image,
            })),
            c.blog.title
          )
        )}
      />

      <Navbar dict={dict.navbar} lang={lang} contact={contact} />

      {/* Blog Header */}
      <div className="pt-32 pb-12 text-center container mx-auto px-4">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
          {dict.blog.title}
        </h1>
        <p className="text-gray-400 max-w-xl mx-auto">
          {dict.blog.subtitle}
        </p>
      </div>

      {/* Blog List Grid */}
      <section className="container mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <Link
              key={blog.id}
              href={`/${lang}/blog/${blog.slug}`}
              aria-label={c.aria.blogLink(blog.title)}
              className="group bg-[#0E0E0E] rounded-2xl overflow-hidden border border-white/5 hover:border-primary/30 transition-all duration-300 block"
            >
              {/* Image */}
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={blog.image}
                  alt={c.blogImageAlt(blog.title)}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  priority={index < 3}
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10 flex items-center gap-2">
                  <Tag size={12} className="text-primary" aria-hidden="true" />
                  <span className="text-xs text-white font-medium uppercase tracking-wider">
                    {blog.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex items-center gap-2 text-gray-500 text-xs mb-4">
                  <Calendar size={14} aria-hidden="true" />
                  <time dateTime={blog.publishedAt}>{blog.date}</time>
                </div>

                <h2 className="text-xl font-bold text-white mb-4 line-clamp-2 group-hover:text-primary transition-colors">
                  {blog.title}
                </h2>

                <div className="flex items-center gap-2 text-sm text-gray-400 group-hover:text-white transition-colors mt-auto">
                  {dict.blog.read_article}
                  <ArrowRight size={16} className="text-primary group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer dict={dict.footer} lang={lang} contact={contact} />
    </main>
  );
}
