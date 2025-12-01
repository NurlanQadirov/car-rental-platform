"use client";
import { Play } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function VideoBanner() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Parallax effekti
  const y = useTransform(scrollYProgress, [0, 1], ["-30%", "30%"]);

  return (
    <section ref={ref} className="relative h-[85vh] md:h-screen overflow-hidden flex items-center justify-center my-10 border-y border-white/5">
      
      {/* Arxa Fon Şəkli (Parallax) */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 w-full h-[130%] -top-[15%] z-0"
      >
        <img 
          src="/video-bg.jpg" // <--- DƏYİŞDİ: Lokal fayl
          alt="Luxury Car Interior" 
          className="w-full h-full object-cover filter brightness-[0.5]" 
        />
        {/* Qara Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#020202] via-transparent to-[#020202]" />
      </motion.div>

      {/* Mərkəzi Məzmun */}
      <div className="relative z-10 text-center px-4 max-w-4xl">
        
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-10 flex justify-center"
        >
          <button className="w-20 h-20 md:w-28 md:h-28 bg-white/5 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20 text-white hover:bg-white hover:text-black transition-all duration-500 group relative overflow-hidden hover:scale-110">
            <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full animate-ping"></span>
            <Play size={36} className="fill-current ml-2 relative z-10" />
          </button>
        </motion.div>

        <motion.h2 
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-5xl md:text-8xl font-bold text-white mb-6 tracking-tight"
        >
          HİSSLƏRİNİZİ <br /> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-yellow-200 to-primary bg-[length:200%_auto] animate-shine">
            HƏRƏKƏTƏ GƏTİRİN
          </span>
        </motion.h2>
        
        <motion.p 
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-gray-300 text-lg md:text-2xl mx-auto font-light leading-relaxed"
        >
          Sürət, komfort və zəriflik bir arada. <br className="hidden md:block"/>
          Bakının ən gözəl mənzərələrini bizim avtomobillərlə kəşf edin.
        </motion.p>
      </div>

    </section>
  );
}