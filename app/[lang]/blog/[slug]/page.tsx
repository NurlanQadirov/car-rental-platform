import type { Metadata } from "next";

import { getDictionary } from "@/get-dictionary";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import JsonLd from "@/app/components/JsonLd";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Tag, Clock } from "lucide-react";
import { notFound, permanentRedirect } from "next/navigation";
import {
  getBlogByRef,
  getBlogSlugParams,
  getBlogs,
  getSiteContact,
  type BlogView,
} from "@/lib/queries";
import { articleSchema, breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";
import {
  alternatesFor,
  copy,
  localizedPath,
  openGraphFor,
  stripHtml,
  truncate,
  twitterFor,
  type LocalizedPaths,
  type SeoLocale,
} from "@/lib/seo";

/** ISR — bax `app/[lang]/page.tsx`-dəki izah. */
export const revalidate = 3600;

interface PageProps {
  params: Promise<{
    lang: SeoLocale;
    slug: string;
  }>;
}

/** Hər dil üçün həmin dilin slug-ı ilə statik səhifə. */
export async function generateStaticParams() {
  return getBlogSlugParams();
}

/** Məqalənin hər dildəki yolu — hreflang cütləri üçün. */
function pathsFor(blog: BlogView): LocalizedPaths {
  return {
    az: `/blog/${blog.slugs.az}`,
    en: `/blog/${blog.slugs.en}`,
    ru: `/blog/${blog.slugs.ru}`,
  };
}

/** Oxu müddəti — dəqiqədə ~200 söz (hardcode "5 min" əvəzinə real hesablama). */
function readingMinutes(plainText: string): number {
  const words = plainText.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  const c = copy(lang);
  const blog = await getBlogByRef(slug, lang);

  if (!blog) {
    return {
      title: c.notFound.title,
      description: c.notFound.description,
      robots: { index: false, follow: false },
    };
  }

  const description =
    blog.excerpt.trim() !== ""
      ? truncate(blog.excerpt, 160)
      : truncate(stripHtml(blog.content), 160);
  const path = `/blog/${blog.slug}`;

  return {
    title: blog.title,
    description,
    alternates: alternatesFor(lang, pathsFor(blog)),
    authors: [{ name: "RentCarBaku" }],
    openGraph: openGraphFor(lang, {
      type: "article",
      title: blog.title,
      description,
      path,
      // `null` = dinamik `opengraph-image.tsx` kartı işlədilir.
      image: null,
      article: {
        publishedTime: blog.publishedAt,
        modifiedTime: blog.updatedAt,
        authors: ["RentCarBaku"],
        section: blog.category,
        tags: [blog.category, ...c.keywords.slice(0, 3)],
      },
    }),
    twitter: twitterFor({ title: blog.title, description, image: null }),
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { lang, slug } = await params;
  const c = copy(lang);

  const blog = await getBlogByRef(slug, lang);
  if (!blog) {
    notFound();
  }

  /*
   * Köhnə rəqəm ID-si (`/az/blog/1`) və ya başqa dilin slug-ı gəlibsə, cari dilin
   * kanonik slug ünvanına DAİMİ yönləndirmə — köhnə linklər 404 verməsin.
   */
  if (blog.slug !== slug) {
    permanentRedirect(localizedPath(lang, `/blog/${blog.slug}`));
  }

  const [dict, contact, allBlogs] = await Promise.all([
    getDictionary(lang),
    getSiteContact(lang),
    getBlogs(lang),
  ]);

  const otherBlogs = allBlogs.filter((item) => item.id !== blog.id);
  const path = `/blog/${blog.slug}`;
  const plain = stripHtml(blog.content);

  return (
    <main className="bg-[#020202] min-h-screen">
      <JsonLd
        id="ld-article"
        data={graph(
          webPageSchema({
            locale: lang,
            path,
            name: blog.title,
            description: truncate(plain, 200),
            type: "ItemPage",
            image: blog.image,
            hasBreadcrumb: true,
            datePublished: blog.publishedAt,
            dateModified: blog.updatedAt,
          }),
          breadcrumbSchema(lang, [
            { name: c.breadcrumb.home, path: "/" },
            { name: c.breadcrumb.blog, path: "/blog" },
            { name: blog.title, path },
          ]),
          articleSchema(lang, {
            id: blog.id,
            slug: blog.slug,
            image: blog.image,
            title: blog.title,
            category: blog.category,
            content: blog.content,
            publishedAt: blog.publishedAt,
            updatedAt: blog.updatedAt,
          })
        )}
      />

      <Navbar
        dict={dict.navbar}
        lang={lang}
        contact={contact}
        alternates={pathsFor(blog)}
      />

      {/* Hero Image Section */}
      <div className="relative h-[60vh] w-full">
        <div className="absolute inset-0 bg-gradient-to-b from-[#020202]/30 via-transparent to-[#020202] z-10" />
        <Image
          src={blog.image}
          alt={c.blogImageAlt(blog.title)}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute bottom-0 left-0 w-full z-20 pb-12">
          <div className="container mx-auto px-4">
            <Link
              href={`/${lang}/blog`}
              aria-label={c.aria.backToBlog}
              className="inline-flex items-center gap-2 text-white/70 hover:text-primary mb-6 transition-colors backdrop-blur-sm bg-black/30 px-4 py-2 rounded-full border border-white/10"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              {dict.blog.back}
            </Link>

            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-300 mb-4">
              <span className="bg-primary/20 text-primary px-3 py-1 rounded text-xs font-bold uppercase tracking-wider border border-primary/20 flex items-center gap-2">
                <Tag size={12} aria-hidden="true" /> {blog.category}
              </span>
              <time dateTime={blog.publishedAt} className="flex items-center gap-2">
                <Calendar size={14} aria-hidden="true" /> {blog.date}
              </time>
              <span className="flex items-center gap-2">
                <Clock size={14} aria-hidden="true" /> {readingMinutes(plain)} {dict.blog.min_read}
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white max-w-4xl leading-tight">
              {blog.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <section className="container mx-auto px-4 py-12 flex flex-col lg:flex-row gap-12">

        {/* Main Article */}
        <article className="lg:w-2/3">
          <div
            className="prose prose-invert prose-lg max-w-none
            prose-headings:text-white prose-p:text-gray-300 prose-strong:text-white prose-li:text-gray-300
            prose-a:text-primary hover:prose-a:text-primary/80 transition-all"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

          {/* Share / Tags Bottom */}
          <div className="mt-12 pt-8 border-t border-white/10 flex justify-between items-center">
             <p className="text-gray-500 italic">
               {dict.blog.share}
             </p>
             <div className="flex gap-4">
               {/* Sosial İkonlar (Sadəcə vizual) */}
               <div aria-hidden="true" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-all cursor-pointer">FB</div>
               <div aria-hidden="true" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-all cursor-pointer">TW</div>
               <div aria-hidden="true" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-all cursor-pointer">IN</div>
             </div>
          </div>
        </article>

        {/* Sidebar (Digər Məqalələr) */}
        <aside className="lg:w-1/3 pl-0 lg:pl-12" aria-label={c.breadcrumb.blog}>
          <div className="sticky top-32">
            <h2 className="text-xl font-bold text-white mb-6 border-l-4 border-primary pl-4">
              {dict.blog.other_posts}
            </h2>
            <div className="flex flex-col gap-6">
              {otherBlogs.map((otherBlog) => (
                <Link
                  key={otherBlog.id}
                  href={`/${lang}/blog/${otherBlog.slug}`}
                  aria-label={c.aria.blogLink(otherBlog.title)}
                  className="group flex gap-4 items-center"
                >
                  <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={otherBlog.image}
                      alt={c.blogImageAlt(otherBlog.title)}
                      fill
                      sizes="96px"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div>
                    <span className="text-xs text-primary font-medium mb-1 block">
                      {otherBlog.category}
                    </span>
                    <h3 className="text-white font-bold leading-tight group-hover:text-primary transition-colors line-clamp-2">
                      {otherBlog.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>

            {/* CTA Box */}
            <div className="mt-10 bg-gradient-to-br from-[#1a1a1a] to-black border border-white/10 p-6 rounded-2xl text-center">
               <h3 className="text-white font-bold text-xl mb-2">
                 {dict.blog.cta_title}
               </h3>
               <p className="text-gray-400 text-sm mb-6">
                 {dict.blog.cta_desc}
               </p>
               <Link
                 href={`/${lang}/cars`}
                 aria-label={c.cars.title}
                 className="block w-full py-3 bg-primary text-black font-bold rounded-lg hover:bg-white transition-colors"
               >
                 {dict.blog.cta_btn}
               </Link>
            </div>
          </div>
        </aside>

      </section>

      <Footer dict={dict.footer} lang={lang} contact={contact} />
    </main>
  );
}
