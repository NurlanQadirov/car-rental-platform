"use client";
import { motion } from "framer-motion";
import { Fuel, Gauge, Zap, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { cars } from "../data"; // <--- BAX BURADA MƏLUMATI ÇƏKİRİK

export default function PopularCars() {
  return (
    <section className="pt-12 pb-32 bg-[#020202] relative overflow-hidden">
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-primary text-sm font-medium tracking-[0.3em] uppercase"
            >
              Showroom
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold text-white mt-3"
            >
              EXCLUSIVE <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-gray-800">FLEET</span>
            </motion.h2>
          </div>
          
          {/* "Bütün Avtomobillər" düyməsi səni /cars səhifəsinə aparacaq */}
          <Link href="/cars" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 border-b border-gray-800 pb-1 hover:border-white">
            Bütün Avtomobillər <ArrowUpRight size={18} />
          </Link>
        </div>

        {/* CARS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          
          {/* DÜZƏLİŞ: .slice(0, 6) kodu yalnız ilk 6 maşını göstərir */}
          {cars.slice(0, 6).map((car, index) => (
            <motion.div
              key={car.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative h-full"
            >
              <Link href={`/cars/${car.id}`} className="block h-full cursor-pointer">
                
                <div className="relative bg-[#080808] rounded-[2rem] p-8 overflow-hidden transition-all duration-500 group-hover:bg-[#0a0a0a] h-full flex flex-col justify-between border border-white/5 group-hover:border-white/10">
                  
                  {/* Spotlight Effect */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-blue-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                  
                  {/* Top Tags */}
                  <div className="flex justify-between items-start relative z-10 mb-4">
                    <span className="text-[10px] font-bold text-gray-500 border border-gray-800 px-3 py-1 rounded-full uppercase tracking-wider group-hover:border-gray-600 transition-colors">
                      {car.category}
                    </span>
                    <div className="text-right">
                      <span className="block text-2xl font-bold text-white">{car.price}₼</span>
                      <span className="text-xs text-gray-500">/günlük</span>
                    </div>
                  </div>

                  {/* Image */}
                  <div className="relative h-56 w-full my-4 flex items-center justify-center">
                    <motion.img
                      src={car.image}
                      alt={car.name}
                      className="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)] transform transition-transform duration-700 ease-out group-hover:scale-110 group-hover:-translate-y-2 relative z-20"
                    />
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-2/3 h-8 bg-black/60 blur-xl rounded-full group-hover:w-3/4 transition-all duration-500" />
                  </div>

                  {/* Info Area */}
                  <div className="relative z-10 mt-auto">
                    
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors truncate pr-2">
                        {car.name}
                      </h3>
                      
                      <div className="w-10 h-10 flex-shrink-0 rounded-full bg-white/5 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all duration-700 ease-out transform group-hover:rotate-45">
                        <ArrowUpRight size={20} />
                      </div>
                    </div>

                    {/* Specs */}
                    <div className="grid grid-cols-3 gap-2 border-t border-white/5 pt-6">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 text-gray-500">
                          <Gauge size={14} />
                          <span className="text-[10px] uppercase">0-100</span>
                        </div>
                        <p className="text-xs font-medium text-gray-300">{car.specs.speed}</p>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 text-gray-500">
                          <Fuel size={14} />
                          <span className="text-[10px] uppercase">Yanacaq</span>
                        </div>
                        <p className="text-xs font-medium text-gray-300">{car.specs.fuel}</p>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 text-gray-500">
                          <Zap size={14} />
                          <span className="text-[10px] uppercase">Mühərrik</span>
                        </div>
                        <p className="text-xs font-medium text-gray-300 truncate">{car.specs.engine}</p>
                      </div>
                    </div>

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