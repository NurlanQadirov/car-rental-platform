"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { copy, type SeoLocale } from "@/lib/seo";

interface VideoBannerProps {
  dict: {
    title_part1: string;
    title_part2: string;
    desc: string;
  };
  lang?: SeoLocale;
}

export default function VideoBanner({ dict, lang = "az" }: VideoBannerProps) {
  const c = copy(lang);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-30%", "30%"]);

  return (
    <section ref={ref} className="relative h-[85vh] md:h-screen overflow-hidden flex items-center justify-center my-10 border-y border-white/5">
      <motion.div 
        style={{ y }}
        className="absolute inset-0 w-full h-[130%] -top-[15%] z-0"
      >
        <Image
          src="/video-bg.jpg"
          alt={c.videoBannerImageAlt}
          fill={true}
          sizes="100vw"
          loading="lazy" 
          priority={false} 
          className="object-cover filter brightness-[0.5]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020202] via-transparent to-[#020202]" />
      </motion.div>

      <div className="relative z-10 text-center px-4 max-w-4xl">
        <motion.h2 
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-5xl md:text-8xl font-bold text-white mb-6 tracking-tight"
        >
          {dict.title_part1} <br /> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-yellow-200 to-primary bg-[length:200%_auto] animate-shine">
            {dict.title_part2}
          </span>
        </motion.h2>
        
        <motion.p 
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-gray-300 text-lg md:text-2xl mx-auto font-light leading-relaxed"
        >
          {dict.desc}
        </motion.p>
      </div>
    </section>
  );
}