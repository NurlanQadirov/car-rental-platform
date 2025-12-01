"use client";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  { name: "Orxan Məmmədov", text: "G-Wagon sifarişi tam vaxtında çatdırıldı. Xidmət səviyyəsi Bakıda gördüyüm ən yaxşısıdır.", role: "CEO, Tech Group" },
  { name: "Leyla Əliyeva", text: "Porsche 911 xəyallarımın maşını idi. Təmizlik və vəziyyəti ideal idi. Təşəkkürlər!", role: "Memar" },
  { name: "Fərid Həsənov", text: "Sənədləşmə cəmi 10 dəqiqə çəkdi. Depozitsiz verilməsi böyük üstünlükdür.", role: "Bank Meneceri" },
  { name: "Murad Vəliyev", text: "Qonaqlarım üçün S-Class sifariş etdim. Sürücü çox peşəkar idi.", role: "Otel İdarəçisi" },
  { name: "Aysel Kərimova", text: "Hava limanında qarşıladılar, maşını təhvil verdilər. Çox rahat servisdir.", role: "Turist" },
];

export default function Testimonials() {
  return (
    <section className="py-32 bg-[#020202] overflow-hidden border-t border-white/5">
      
      <div className="container mx-auto px-4 mb-16 text-center">
        <span className="text-primary text-sm font-medium tracking-[0.3em] uppercase">
          Client Stories
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-white mt-3">
          ETİBARLI <span className="text-gray-600">TƏRƏFDAŞ</span>
        </h2>
      </div>

      {/* Infinite Scroll Container */}
      <div className="relative flex w-full overflow-hidden mask-image-linear-gradient">
        
        {/* Yan tərəflərə "Fade" effekti (Kartlar yavaşca yox olur) */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#020202] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#020202] to-transparent z-10" />

        <motion.div
          className="flex gap-8 whitespace-nowrap pl-8"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
        >
          {/* Siyahını 2 dəfə təkrar edirik ki, kəsilmə hiss olunmasın */}
          {[...reviews, ...reviews].map((review, i) => (
            <div
              key={i}
              className="w-[400px] p-8 rounded-3xl bg-[#080808] border border-white/5 hover:border-primary/30 transition-colors flex-shrink-0 relative group"
            >
              <Quote className="text-primary/20 absolute top-6 right-6" size={48} />
              
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={14} className="fill-primary text-primary" />
                ))}
              </div>

              <p className="text-gray-300 mb-8 text-lg whitespace-normal leading-relaxed font-light">
                &quot;{review.text}&quot;
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-700 to-black flex items-center justify-center font-bold text-white border border-white/10">
                  {review.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-white">{review.name}</h4>
                  <span className="text-xs text-gray-500 uppercase tracking-wider">{review.role}</span>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}