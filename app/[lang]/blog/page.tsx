import { getDictionary } from "@/get-dictionary";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Tag } from "lucide-react";
import { blogs } from "@/app/data"; 

interface BlogPageProps {
  params: Promise<{
    lang: "az" | "en" | "ru";
  }>;
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <main className="bg-[#020202] min-h-screen flex flex-col">
      <Navbar dict={dict.navbar} lang={lang} />
      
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
          {blogs.map((blog) => (
            <Link 
              key={blog.id} 
              href={`/${lang}/blog/${blog.id}`} 
              className="group bg-[#0E0E0E] rounded-2xl overflow-hidden border border-white/5 hover:border-primary/30 transition-all duration-300 block"
            >
              {/* Image */}
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={blog.image}
                  alt={blog.title[lang as keyof typeof blog.title]}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10 flex items-center gap-2">
                  <Tag size={12} className="text-primary" />
                  <span className="text-xs text-white font-medium uppercase tracking-wider">
                    {blog.category[lang as keyof typeof blog.category]}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex items-center gap-2 text-gray-500 text-xs mb-4">
                  <Calendar size={14} />
                  <span>{blog.date[lang as keyof typeof blog.date]}</span>
                </div>

                <h3 className="text-xl font-bold text-white mb-4 line-clamp-2 group-hover:text-primary transition-colors">
                  {blog.title[lang as keyof typeof blog.title]}
                </h3>

                <div className="flex items-center gap-2 text-sm text-gray-400 group-hover:text-white transition-colors mt-auto">
                  {lang === "az" ? "Oxumağa davam et" : lang === "en" ? "Read more" : "Читать далее"} 
                  <ArrowRight size={16} className="text-primary group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer dict={dict.footer} />
    </main>
  );
}