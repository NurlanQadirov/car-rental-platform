"use client";
import { motion } from "framer-motion";
import { SiMercedes, SiBmw, SiPorsche, SiBentley, SiLamborghini, SiFerrari, SiLandrover, SiAudi } from "react-icons/si";

const brands = [
  { icon: SiMercedes, name: "Mercedes-Benz" },
  { icon: SiPorsche, name: "Porsche" },
  { icon: SiBmw, name: "BMW" },
  { icon: SiBentley, name: "Bentley" },
  { icon: SiLamborghini, name: "Lamborghini" },
  { icon: SiFerrari, name: "Ferrari" },
  { icon: SiLandrover, name: "Range Rover" },
  { icon: SiAudi, name: "Audi" },
];

export default function Brands() {
  return (
    <section className="py-10 bg-black border-y border-white/10 overflow-hidden relative z-20">
      
      <div className="flex">
        <motion.div
          initial={{ x: 0 }}
          animate={{ x: "-100%" }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="flex gap-16 md:gap-24 pr-16 md:pr-24 whitespace-nowrap"
        >
          {/* Siyahını 3 dəfə təkrar edirik ki, sonsuz olsun */}
          {[...brands, ...brands, ...brands].map((brand, i) => (
            <div key={i} className="group flex items-center gap-3 cursor-pointer">
              <brand.icon 
                size={40} 
                className="text-gray-600 transition-all duration-300 group-hover:text-white group-hover:scale-110" 
              />
              <span className="text-xl font-bold text-gray-700 group-hover:text-white transition-colors uppercase hidden md:block">
                {brand.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}