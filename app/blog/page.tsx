"use client";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { Calendar, User, ArrowRight } from "lucide-react";
import Link from "next/link";

const posts = [
  {
    id: 1,
    title: "Bakıda Avtomobil İcarəsi: Nələrə Diqqət Etməli?",
    excerpt: "İcarə müqaviləsi bağlamazdan əvvəl bilməli olduğunuz 5 qızıl qayda. Sığorta, depozit və yanacaq siyasəti haqqında ətraflı.",
    date: "12 Yanvar, 2025",
    author: "Rəşad Əliyev",
    category: "Məsləhət",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Qış Aylarında Qəbələ və Şahdağ Səfəri",
    excerpt: "Dağlıq ərazilərə səfər üçün ən ideal SUV modelləri. Qarlı yollarda təhlükəsizlik və zəncir istifadəsi qaydaları.",
    date: "08 Fevral, 2025",
    author: "Leyla Məmmədova",
    category: "Səyahət",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Rolls-Royce Cullinan: Lüksün Yeni Zirvəsi",
    excerpt: "Avtoparkımıza yeni daxil olan Cullinan modelinin video icmalı. Bu avtomobil niyə dünyanın ən bahalı SUV-dur?",
    date: "15 Mart, 2025",
    author: "Admin",
    category: "Avtomobillər",
    image: "https://images.unsplash.com/photo-1631295868223-63265b40d9e4?q=80&w=2070&auto=format&fit=crop"
  }
];

export default function BlogPage() {
  return (
    <main className="bg-[#020202] min-h-screen flex flex-col">
      <Navbar />
      
      <section className="pt-40 pb-20 container mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">BLOG & XƏBƏRLƏR</h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          Avtomobil dünyasından son yeniliklər, səyahət bələdçisi və şirkətimiz haqqında ən son məlumatlar.
        </p>
      </section>

      <section className="container mx-auto px-4 pb-24 flex-grow">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {posts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer flex flex-col h-full"
            >
              {/* Şəkil Hissəsi */}
              <div className="relative h-64 rounded-3xl overflow-hidden mb-6 border border-white/10 shrink-0">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-xs font-bold text-white uppercase tracking-wider">
                  {post.category}
                </div>
              </div>

              {/* Yazı Hissəsi - Flex istifadə edərək düyməni sona atırıq */}
              <div className="flex flex-col flex-grow">
                <div className="mb-4">
                    <div className="flex items-center gap-4 text-xs text-gray-500 uppercase tracking-widest font-medium mb-3">
                      <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                      <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-white leading-tight group-hover:text-primary transition-colors mb-3">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-400 line-clamp-3 text-sm leading-relaxed">
                      {post.excerpt}
                    </p>
                </div>

                {/* Düymə - mt-auto (margin-top: auto) onu həmişə aşağı itələyir */}
                <div className="mt-auto pt-2">
                  <span className="inline-flex items-center gap-2 text-primary font-bold text-sm hover:gap-3 transition-all">
                    Oxumağa davam et <ArrowRight size={16} />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}