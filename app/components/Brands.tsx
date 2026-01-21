"use client";
import Image from "next/image";
import { motion } from "framer-motion";

const brands = [
  { name: "Mercedes", logo: "https://upload.wikimedia.org/wikipedia/commons/9/90/Mercedes-Logo.svg" },
  { name: "BMW", logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/BMW.svg" },
  { name: "Porsche", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Dr._Ing._h.c._F._Porsche_AG_Logo.svg/1024px-Dr._Ing._h.c._F._Porsche_AG_Logo.svg.png" }, // Logo linkini yenilədim
  { name: "Audi", logo: "https://upload.wikimedia.org/wikipedia/commons/9/92/Audi-Logo_2016.svg" },
  { name: "Bentley", logo: "https://upload.wikimedia.org/wikipedia/commons/d/d7/Bentley_logo_black.svg" },
  { name: "Rolls Royce", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a0/Rolls-Royce_Motor_Cars_logo.svg" },
];

export default function Brands() {
  return (
    <section className="py-10 bg-[#020202] border-b border-white/5 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 md:gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {brands.map((brand, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="relative w-16 h-16 md:w-20 md:h-20 flex items-center justify-center hover:opacity-100 transition-opacity"
            >
            
              <img 
                src={brand.logo} 
                alt={brand.name} 
                className="w-full h-full object-contain brightness-200 invert"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}