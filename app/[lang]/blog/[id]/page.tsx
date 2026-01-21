import { getDictionary } from "@/get-dictionary";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Tag, Clock } from "lucide-react";
import { blogs } from "@/app/data"; 
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{
    lang: "az" | "en" | "ru";
    id: string;
  }>;
}

export default async function BlogPostPage({ params }: PageProps) {
  const { lang, id } = await params;
  const dict = await getDictionary(lang);


  const blog = blogs.find((b) => b.id === Number(id));

 
  if (!blog) {
    notFound();
  }

 
  const title = blog.title[lang as keyof typeof blog.title];
  const content = blog.content[lang as keyof typeof blog.content];
  const category = blog.category[lang as keyof typeof blog.category];
  const date = blog.date[lang as keyof typeof blog.date];

  return (
    <main className="bg-[#020202] min-h-screen">
      <Navbar dict={dict.navbar} lang={lang} />

      {/* Hero Image Section */}
      <div className="relative h-[60vh] w-full">
        <div className="absolute inset-0 bg-gradient-to-b from-[#020202]/30 via-transparent to-[#020202] z-10" />
        <Image
          src={blog.image}
          alt={title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute bottom-0 left-0 w-full z-20 pb-12">
          <div className="container mx-auto px-4">
            <Link 
              href={`/${lang}/blog`}
              className="inline-flex items-center gap-2 text-white/70 hover:text-primary mb-6 transition-colors backdrop-blur-sm bg-black/30 px-4 py-2 rounded-full border border-white/10"
            >
              <ArrowLeft size={16} /> 
              {lang === "az" ? "Geri qayıt" : lang === "en" ? "Go back" : "Назад"}
            </Link>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-300 mb-4">
              <span className="bg-primary/20 text-primary px-3 py-1 rounded text-xs font-bold uppercase tracking-wider border border-primary/20 flex items-center gap-2">
                <Tag size={12} /> {category}
              </span>
              <span className="flex items-center gap-2">
                <Calendar size={14} /> {date}
              </span>
              <span className="flex items-center gap-2">
                <Clock size={14} /> 5 min read
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white max-w-4xl leading-tight">
              {title}
            </h1>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <section className="container mx-auto px-4 py-12 flex flex-col lg:flex-row gap-12">
        
        {/* Main Article */}
        <div className="lg:w-2/3">
          <div 
            className="prose prose-invert prose-lg max-w-none 
            prose-headings:text-white prose-p:text-gray-300 prose-strong:text-white prose-li:text-gray-300
            prose-a:text-primary hover:prose-a:text-primary/80 transition-all"
            dangerouslySetInnerHTML={{ __html: content }} 
          />
          
          {/* Share / Tags Bottom */}
          <div className="mt-12 pt-8 border-t border-white/10 flex justify-between items-center">
             <p className="text-gray-500 italic">
               {lang === "az" ? "Paylaşmağı unutmayın" : lang === "en" ? "Don't forget to share" : "Не забудьте поделиться"}
             </p>
             <div className="flex gap-4">
               {/* Sosial İkonlar (Sadəcə vizual) */}
               <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-all cursor-pointer">FB</div>
               <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-all cursor-pointer">TW</div>
               <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-all cursor-pointer">IN</div>
             </div>
          </div>
        </div>

        {/* Sidebar (Digər Məqalələr) */}
        <div className="lg:w-1/3 pl-0 lg:pl-12">
          <div className="sticky top-32">
            <h3 className="text-xl font-bold text-white mb-6 border-l-4 border-primary pl-4">
              {lang === "az" ? "Digər Yazılar" : lang === "en" ? "Other Posts" : "Другие посты"}
            </h3>
            <div className="flex flex-col gap-6">
              {blogs.filter(b => b.id !== Number(id)).map((otherBlog) => (
                <Link key={otherBlog.id} href={`/${lang}/blog/${otherBlog.id}`} className="group flex gap-4 items-center">
                  <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                    <Image 
                      src={otherBlog.image} 
                      alt={otherBlog.title[lang as keyof typeof otherBlog.title]}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div>
                    <span className="text-xs text-primary font-medium mb-1 block">
                      {otherBlog.category[lang as keyof typeof otherBlog.category]}
                    </span>
                    <h4 className="text-white font-bold leading-tight group-hover:text-primary transition-colors line-clamp-2">
                      {otherBlog.title[lang as keyof typeof otherBlog.title]}
                    </h4>
                  </div>
                </Link>
              ))}
            </div>
            
            {/* CTA Box */}
            <div className="mt-10 bg-gradient-to-br from-[#1a1a1a] to-black border border-white/10 p-6 rounded-2xl text-center">
               <h4 className="text-white font-bold text-xl mb-2">
                 {lang === "az" ? "Avtomobil Lazımdır?" : lang === "en" ? "Need a Car?" : "Нужна машина?"}
               </h4>
               <p className="text-gray-400 text-sm mb-6">
                 {lang === "az" ? "Premium avtomobillərimizlə səyahətinizi unudulmaz edin." : "Make your trip unforgettable with our premium cars."}
               </p>
               <Link href={`/${lang}/cars`} className="block w-full py-3 bg-primary text-black font-bold rounded-lg hover:bg-white transition-colors">
                 {lang === "az" ? "Kataloqa Keç" : "View Catalog"}
               </Link>
            </div>
          </div>
        </div>

      </section>

      <Footer dict={dict.footer} />
    </main>
  );
}