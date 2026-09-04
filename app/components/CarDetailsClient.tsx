"use client";
import { motion } from "framer-motion";
import { ArrowLeft, Check, Fuel, Gauge, Zap, Calendar } from "lucide-react";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { categoryPath, copy, localizedPath, type SeoLocale } from "@/lib/seo";
import type { CarView, SiteContact } from "@/lib/queries";

interface CarDetailsProps {
  /** Bazadan gələn avtomobil. */
  car: CarView;
  dict: {
    back: string;
    speed: string;
    fuel: string;
    engine: string;
    year: string;
    daily_price: string;
    per_day: string;
    available: string;
    no_deposit: string;
    order_whatsapp: string;
    order_desc: string;
  };
  lang: SeoLocale;
  /** Bazadan gələn əlaqə məlumatı — WhatsApp sifariş düyməsi üçün. */
  contact: SiteContact;
}

export default function CarDetailsClient({
  car,
  dict,
  lang,
  contact,
}: CarDetailsProps) {
  const c = copy(lang);

  const text = car.description;

  return (
    <div className="pt-32 pb-20 container mx-auto px-4">
      <Link
        href={`/${lang}/cars`}
        aria-label={c.aria.backToCars}
        className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
      >
        <ArrowLeft size={20} aria-hidden="true" /> {dict.back}
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} className="relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-b from-white/5 to-transparent rounded-full blur-[60px] -z-10" />
          {/*
            next/image-ə keçirilmir: şəkillərin təbii en/hündürlük nisbəti müxtəlifdir,
            sabit width/height vermək `h-auto` ilə layout sıçraması yaradardı.
            LCP üçün fetchPriority="high" kifayət edir.
          */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={car.image}
            alt={c.carImageAlt(car.model, car.category)}
            fetchPriority="high"
            decoding="async"
            className="w-full h-auto object-contain drop-shadow-2xl z-10"
          />
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="space-y-8">
          <div>
            {/*
              Kateqoriya nişanı indi kateqoriya səhifəsinə keçiddir — avtomobil ↔
              kateqoriya arasında indekslənən daxili link. Siniflər eynidir,
              görünüş dəyişmir (yalnız hover rəngi əlavə olunub).
            */}
            <Link
              href={localizedPath(lang, categoryPath(lang, car.categorySlug))}
              className="text-primary tracking-[0.2em] text-sm font-bold uppercase border border-primary/20 px-3 py-1 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors"
            >
              {car.category}
            </Link>
            <h1 className="text-4xl md:text-6xl font-bold text-white mt-4 mb-2">{car.model}</h1>
            <p className="text-gray-400 leading-relaxed text-lg">{text}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Gauge, label: dict.speed, val: car.specs.speed },
              { icon: Fuel, label: dict.fuel, val: car.specs.fuel },
              { icon: Zap, label: dict.engine, val: car.specs.engine },
              { icon: Calendar, label: dict.year, val: car.specs.year },
            ].map((item, i) => (
              <div key={i} className="bg-[#080808] p-4 rounded-2xl border border-white/5 flex items-center gap-4">
                <div className="p-3 bg-white/5 rounded-xl text-primary"><item.icon size={20} aria-hidden="true" /></div>
                <div><p className="text-gray-500 text-xs uppercase">{item.label}</p><p className="text-white font-bold">{item.val}</p></div>
              </div>
            ))}
          </div>

          <div className="bg-[#111] p-6 rounded-3xl border border-white/10 mt-8">
            <div className="flex justify-between items-end mb-6">
              <div><p className="text-gray-400">{dict.daily_price}</p><div className="flex items-baseline gap-1"><span className="text-4xl font-bold text-white">{car.price}₼</span><span className="text-gray-500">/ {dict.per_day}</span></div></div>
              <div className="flex flex-col items-end gap-1"><span className="flex items-center gap-1 text-green-500 text-sm"><Check size={14} aria-hidden="true" /> {dict.available}</span><span className="text-gray-500 text-xs">{dict.no_deposit}</span></div>
            </div>
            <Link
              href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(`Salam, ${car.model} icarə etmək istəyirəm.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={c.aria.whatsapp}
              className="group w-full bg-white text-[#25D366] font-bold py-4 rounded-xl flex items-center justify-center gap-3 transition-all hover:bg-[#25D366] hover:text-white hover:scale-105"
            >
              <FaWhatsapp size={26} aria-hidden="true" /><span className="text-lg">{dict.order_whatsapp}</span>
            </Link>
            <p className="text-center text-gray-600 text-xs mt-3">{dict.order_desc}</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
