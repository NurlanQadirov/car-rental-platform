"use client";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { motion } from "framer-motion";

// Blog datası (Sadəlik üçün bura əlavə edirik, real layihədə data.ts-dən gəlməlidir)
const recentPosts = [
  {
    id: 1,
    title: "Bakıda Avtomobil İcarəsi: Nələrə Diqqət Etməli?",
    date: "12 Yanvar, 2025",
    category: "Məsləhət",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Qış Aylarında Qəbələ və Şahdağ Səfəri",
    date: "08 Fevral, 2025",
    category: "Səyahət",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Rolls-Royce Cullinan: Lüksün Yeni Zirvəsi",
    date: "15 Mart, 2025",
    category: "Avtomobillər",
    image: "https://images.unsplash.com/photo-1631295868223-63265b40d9e4?q=80&w=2070&auto=format&fit=crop"
  }
];

export default function BlogPreview() {
  return (
    <section className="py-24 bg-[#020202]">
      <div className="container mx-auto px-4">
        
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-primary text-sm font-medium tracking-[0.3em] uppercase">
              Yeniliklər
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-3">
              SON MƏQALƏLƏR
            </h2>
          </div>
          <Link href="/blog" className="hidden md:flex items-center gap-2 text-white hover:text-primary transition-colors border-b border-white/20 pb-1 hover:border-primary">
            Hamısını Oxu <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {recentPosts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <Link href="/blog">
                <div className="relative h-60 rounded-3xl overflow-hidden mb-6 border border-white/10">
                  <div className="absolute top-4 left-4 z-10 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-wider">
                    {post.category}
                  </div>
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Qara overlay */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                </div>

                <div className="flex items-center gap-3 text-xs text-gray-500 mb-3 uppercase tracking-wider">
                  <Calendar size={14} className="text-primary" /> {post.date}
                </div>
                
                <h3 className="text-xl font-bold text-white leading-snug group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
           <Link href="/blog" className="inline-flex items-center gap-2 text-white hover:text-primary transition-colors border-b border-white/20 pb-1">
            Hamısını Oxu <ArrowRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
}