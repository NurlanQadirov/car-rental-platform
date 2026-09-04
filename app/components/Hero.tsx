"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { copy, type SeoLocale } from "@/lib/seo";

interface HeroProps {
  dict: {
    subtitle: string;
    title_part1: string;
    title_part2: string;
    desc: string;
    button: string;
  };
  lang: SeoLocale;
}

export default function Hero({ dict, lang }: HeroProps) {
  const c = copy(lang);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#020202] flex items-center">
      <div className="absolute top-0 right-0 w-full md:w-[65%] h-full z-0">
        <div className="relative w-full h-full hero-zoom-animation">
          <Image
            src="/hero-bg.jpg"
            alt={c.heroImageAlt}
            fill
            priority={true}
            quality={65}
            sizes="(max-width: 768px) 100vw, (min-width: 769px) 65vw"
            className="object-cover object-[75%] md:object-center"
            {...{ fetchPriority: "high" }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#020202]/80 to-[#020202] z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020202]/60 via-transparent to-[#020202] z-10" />
      </div>

      <div className="container mx-auto px-4 relative z-20 h-full flex flex-col justify-center pt-10 md:pt-0">
        <div className="max-w-full md:max-w-2xl lg:max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-3 mb-6 md:mb-8"
          >
            <div className="h-[1px] w-8 md:w-12 bg-primary"></div>
            <span className="text-primary tracking-[0.2em] md:tracking-[0.3em] text-xs md:text-sm font-medium uppercase">
              {dict.subtitle}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            
            className="text-5xl sm:text-6xl md:text-6xl lg:text-8xl font-bold text-white leading-[1.1] mb-6 md:mb-8 max-w-[80%] md:max-w-full"
          >
            {dict.title_part1} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-600">
              {dict.title_part2}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-gray-400 text-sm md:text-lg leading-relaxed max-w-xs md:max-w-md mb-8 md:mb-10 border-l-2 border-white/10 pl-4 md:pl-6"
          >
            {dict.desc}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-4 md:gap-6"
          >
            <Link
              href={`/${lang}/cars`}
              aria-label={c.cars.title}
              className="
                bg-white text-black 
                px-8 py-3 md:px-10 md:py-4 rounded-full font-bold 
                flex items-center gap-2 group text-sm md:text-base 
                transition-all duration-500 ease-out
                hover:scale-105 hover:bg-primary 
                hover:shadow-[0_0_30px_rgba(212,175,55,0.6)]
              "
            >
              {dict.button}
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform duration-500"
              />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}