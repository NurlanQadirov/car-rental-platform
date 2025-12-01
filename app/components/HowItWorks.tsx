"use client";
import { Search, CalendarCheck, CarFront } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  {
    icon: Search,
    title: "Avtomobili Seç",
    desc: "Geniş kataloqumuzdan zövqünüzə uyğun premium avtomobili bəyənin.",
  },
  {
    icon: CalendarCheck,
    title: "Sifarişi Təsdiqlə",
    desc: "WhatsApp vasitəsilə və ya saytdan dərhal sifarişinizi rəsmiləşdirin.",
  },
  {
    icon: CarFront,
    title: "Sürüşdən Zövq Al",
    desc: "Avtomobili qapınıza qədər gətiririk. Açarı götürün və yola çıxın.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-[#020202]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-gray-500 text-sm uppercase tracking-widest">Sadə Proses</span>
          <h2 className="text-3xl font-bold text-white mt-2">KİRAYƏ NECƏ İŞLƏYİR?</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Bağlayıcı Xətt (Yalnız Desktopda) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-[1px] bg-gradient-to-r from-transparent via-gray-800 to-transparent border-t border-dashed border-gray-700" />

          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="relative flex flex-col items-center text-center z-10"
            >
              <div className="w-24 h-24 rounded-full bg-[#080808] border border-white/10 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(0,0,0,1)]">
                <step.icon size={32} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-gray-400 text-sm max-w-xs">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}