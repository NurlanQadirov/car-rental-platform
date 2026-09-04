"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { copy, type SeoLocale } from "@/lib/seo";
import type { BlogListItem } from "@/lib/queries";

interface BlogPreviewProps {
  dict: {
    subtitle: string;
    title: string;
    read_all: string;
    read_more: string;
  };
  lang?: SeoLocale;
  /** Bazadan gələn ən yeni məqalələr. */
  blogs: BlogListItem[];
}

export default function BlogPreview({ dict, lang = "az", blogs }: BlogPreviewProps) {
  const c = copy(lang);

  const recentBlogs = blogs.slice(0, 3);

  return (
    <section className="py-24 bg-[#020202] relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary text-sm font-bold tracking-[0.3em] uppercase mb-4 block">
              {dict.subtitle}
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              {dict.title}
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {/* Hamısını Oxu Düyməsi */}
            <Link
              href={`/${lang}/blog`}
              aria-label={c.blog.title}
              className="group flex items-center gap-3 text-white hover:text-primary transition-colors pb-2 border-b border-white/10 hover:border-primary"
            >
              <span className="text-sm font-bold uppercase tracking-wider">{dict.read_all}</span>
              <ArrowRight size={18} aria-hidden="true" className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {recentBlogs.map((blog, index) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <Link
                href={`/${lang}/blog/${blog.slug}`}
                aria-label={c.aria.blogLink(blog.title)}
                className="block h-full"
              >
                {/* Şəkil Hissəsi */}
                <div className="relative h-[300px] mb-6 rounded-2xl overflow-hidden border border-white/10">
                  <Image
                    src={blog.image}
                    alt={c.blogImageAlt(blog.title)}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Qaranlıqlaşdırma effekti */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  
                  {/* Kateqoriya */}
                  <div className="absolute top-4 left-4 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
                    <span className="text-xs font-bold text-white uppercase tracking-wider">
                      {blog.category}
                    </span>
                  </div>
                </div>

                {/* Mətn Hissəsi */}
                <div className="flex items-center gap-3 text-gray-500 text-sm mb-4">
                  <Calendar size={16} aria-hidden="true" className="text-primary" />
                  <time dateTime={blog.publishedAt}>{blog.date}</time>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 leading-tight group-hover:text-primary transition-colors line-clamp-2">
                  {blog.title}
                </h3>

                <span className="inline-flex items-center gap-2 text-sm font-medium text-gray-400 group-hover:text-white transition-colors">
                  {dict.read_more}
                  <ArrowRight size={16} aria-hidden="true" className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}