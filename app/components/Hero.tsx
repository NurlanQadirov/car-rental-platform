"use client";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#020202] flex items-center">
      
      {/* SAĞ TƏRƏF - MAŞIN FONU */}
      <div className="absolute top-0 right-0 w-full md:w-[65%] h-full z-0">
        {/* Şəkil */}
        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5 }}
          src="/hero-bg.jpg"
          alt="Luxury Car Detail"
          // DƏYİŞİKLİK: object-[70%] telefonda şəkli tənzimləyir
          className="w-full h-full object-cover object-[75%] md:object-center"
          // DƏYİŞİKLİK: Performans üçün (PageSpeed xalını qaldırır)
          
        />
        
        {/* Qara Gradientlər - Yazının oxunması üçün */}
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#020202]/80 to-[#020202] z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020202]/60 via-transparent to-[#020202] z-10" />
      </div>

      {/* SOL TƏRƏF - YAZILAR */}
      <div className="container mx-auto px-4 relative z-20 h-full flex flex-col justify-center pt-10 md:pt-0">
        <div className="max-w-2xl">
          
          {/* Premium Tag */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-3 mb-6 md:mb-8"
          >
            <div className="h-[1px] w-8 md:w-12 bg-primary"></div>
            <span className="text-primary tracking-[0.2em] md:tracking-[0.3em] text-xs md:text-sm font-medium uppercase">
              Premium Rental Baku
            </span>
          </motion.div>

          {/* Main Title - TELEFONDA KİÇİLDİLDİ */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            // DƏYİŞİKLİK: text-4xl (mobil) -> text-8xl (desktop)
            className="text-5xl sm:text-6xl md:text-8xl font-bold text-white leading-[1.1] mb-6 md:mb-8 max-w-[80%] md:max-w-full"
          >
            THE ART OF <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-600">
              PERFORMANCE
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-gray-400 text-sm md:text-lg leading-relaxed max-w-xs md:max-w-md mb-8 md:mb-10 border-l-2 border-white/10 pl-4 md:pl-6"
          >
            Güc, komfort və status. Bakı küçələrində iz qoymaq üçün 
            xəyallarınızdakı avtomobili indi idarə edin.
          </motion.p>

          {/* Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-4 md:gap-6"
          >
            <button className="bg-white text-black px-8 py-3 md:px-10 md:py-4 rounded-full font-bold hover:bg-primary transition-colors duration-300 flex items-center gap-2 group text-sm md:text-base">
              Kataloqa Bax <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="px-6 py-3 md:px-8 md:py-4 rounded-full border border-white/20 text-white font-medium hover:bg-white/10 transition-all flex items-center gap-3 backdrop-blur-sm text-sm md:text-base">
              <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-white/20 flex items-center justify-center">
                <Play size={10} className="fill-white ml-0.5" />
              </div>
              Video İcmal
            </button>
          </motion.div>

        </div>
      </div>

    </section>
  );
}