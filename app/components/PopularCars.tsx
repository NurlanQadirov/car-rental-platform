"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gauge, Zap, Armchair } from "lucide-react";
import { copy, type SeoLocale } from "@/lib/seo";
import type { CarView } from "@/lib/queries";

interface PopularCarsProps {
  dict: {
    subtitle: string;
    title_part1: string;
    title_part2: string;
    view_all: string;
    per_day: string;
    rent_btn?: string;
  };
  lang: SeoLocale;
  /** Bazadan gələn "populyar" avtomobillər (`isFeatured`). */
  cars: CarView[];
}

export default function PopularCars({ dict, lang, cars }: PopularCarsProps) {
  const c = copy(lang);

  const popularCars = cars.slice(0, 4);

  return (
    <section className="py-24 bg-[#020202]">
      <div className="container mx-auto px-4">
        {/* Başlıq Hissəsi */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary text-sm font-bold tracking-[0.3em] uppercase mb-4 block">
              {dict.subtitle}
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              {dict.title_part1} <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-200">{dict.title_part2}</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link
              href={`/${lang}/cars`}
              aria-label={c.cars.title}
              className="group flex items-center gap-3 text-white hover:text-primary transition-colors pb-2 border-b border-white/10 hover:border-primary"
            >
              <span className="text-sm font-bold uppercase tracking-wider">{dict.view_all}</span>
              <ArrowRight size={18} aria-hidden="true" className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Maşınlar Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {popularCars.map((car, index) => (
            <motion.div
              key={car.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <Link href={`/${lang}/cars/${car.slug}`} aria-label={c.aria.carLink(car.model)} className="block h-full">
                <div className="relative h-full bg-[#0E0E0E] rounded-2xl overflow-hidden transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.7)] border border-white/5 group-hover:border-primary/30 flex flex-col">
                  
                  {/* Şəkil */}
                  <div className="relative h-[220px] w-full bg-gradient-to-b from-[#151515] to-[#0E0E0E] flex items-center justify-center overflow-hidden">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-primary/20 blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-full" />
                    
                    <Image
                      src={car.image}
                      alt={c.carImageAlt(car.model, car.category)}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-contain p-4 transition-transform duration-700 ease-out group-hover:scale-110 z-10"
                    />
                    
                    <div className="absolute top-4 right-4 z-20 bg-black/40 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-lg">
                      <span className="text-white font-bold text-sm">{car.price}₼</span>
                      <span className="text-[10px] text-gray-400 font-light">/{dict.per_day}</span>
                    </div>
                  </div>

                  {/* Məlumat */}
                  <div className="p-6 mt-auto">
                    <div className="mb-6">
                      <span className="text-[10px] font-bold text-primary uppercase tracking-wider mb-1 block">
                        {car.brand}
                      </span>
                      <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors duration-300 truncate">
                        {car.model}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/5 pt-4 mb-6">
                      <div className="flex items-center gap-2">
                        <Gauge size={16} aria-hidden="true" className="text-gray-500" />
                        <span className="text-xs text-gray-300 font-medium">{car.specs.speed}</span>
                      </div>
                      <div className="w-[1px] h-4 bg-white/10" />
                      <div className="flex items-center gap-2">
                        <Zap size={16} aria-hidden="true" className="text-gray-500" />
                        <span className="text-xs text-gray-300 font-medium">{car.specs.power}</span>
                      </div>
                      <div className="w-[1px] h-4 bg-white/10" />
                      <div className="flex items-center gap-2">
                        <Armchair size={16} aria-hidden="true" className="text-gray-500" />
                        <span className="text-xs text-gray-300 font-medium">{car.specs.seats}</span>
                      </div>
                    </div>

                    {/* Kart özü <a>-dır — içəridə <button> yerinə <span> (etibarlı HTML). */}
                    <span className="w-full py-3.5 rounded-xl bg-white/5 border border-white/5 text-white text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 group-hover:bg-primary/10 group-hover:border-primary/50 group-hover:text-white">
                      {dict.rent_btn || "Kirayələ"} <ArrowRight size={16} aria-hidden="true" className="text-primary group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}