"use client";
import { motion } from "framer-motion";
import Image from "next/image";

interface AboutClientProps {
  dict: any;
}

export default function AboutClient({ dict }: AboutClientProps) {
  return (
    <div className="pt-32 pb-24 container mx-auto px-4">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-4xl md:text-6xl font-bold text-white mb-6">
          {dict.title}
        </motion.h1>
        <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="text-xl text-primary font-medium mb-8">
          {dict.subtitle}
        </motion.p>
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="text-gray-400 space-y-4 leading-relaxed">
          <p>{dict.desc1}</p>
          <p>{dict.desc2}</p>
        </motion.div>
      </div>

      {/* Statistika */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
        {[
          { num: "5+", label: dict.stat1 },
          { num: "1000+", label: dict.stat2 },
          { num: "50+", label: dict.stat3 },
        ].map((item, i) => (
          <div key={i} className="bg-[#080808] p-10 rounded-3xl border border-white/5 text-center">
            <div className="text-5xl font-bold text-white mb-2">{item.num}</div>
            <div className="text-gray-500 uppercase tracking-widest text-xs">{item.label}</div>
          </div>
        ))}
      </div>

      {/* Şəkil */}
      <div className="relative h-[400px] rounded-3xl overflow-hidden border border-white/10">
        <Image 
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2070&auto=format&fit=crop" 
          alt="About Us" 
          fill 
          className="object-cover opacity-60 hover:opacity-100 transition-opacity duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
      </div>
    </div>
  );
}