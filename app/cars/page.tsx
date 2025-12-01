"use client";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { cars } from "../data"; // data.ts faylından götürürük
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Fuel, Gauge, Zap, Search } from "lucide-react";

const categories = ["Hamısı", "SUV CLASS", "SPORT CLASS", "BUSINESS SPORT"];

export default function CarsPage() {
  const [activeCategory, setActiveCategory] = useState("Hamısı");

  // Filter məntiqi
  const filteredCars = activeCategory === "Hamısı" 
    ? cars 
    : cars.filter(car => car.category === activeCategory);

  return (
    <main className="bg-[#020202] min-h-screen">
      <Navbar />
      
      {/* Header Section */}
      <div className="pt-32 pb-12 container mx-auto px-4">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Avtoparkımız</h1>
        <p className="text-gray-400 max-w-xl">
          Bakının ən geniş premium avtomobil kolleksiyası. İstəyinizə uyğun modeli seçin və səyahətdən zövq alın.
        </p>

        {/* Filter Bar */}
        <div className="mt-12 flex flex-wrap gap-4 border-b border-white/10 pb-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-sm font-bold uppercase tracking-wider px-4 py-2 rounded-full transition-all ${
                activeCategory === cat 
                  ? "bg-primary text-black" 
                  : "text-gray-500 hover:text-white bg-white/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <section className="container mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCars.map((car, index) => (
            <motion.div
              key={car.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
               <Link href={`/cars/${car.id}`} className="group block h-full">
                <div className="relative bg-[#080808] rounded-[2rem] p-6 h-full border border-white/5 hover:border-white/20 transition-all duration-500 flex flex-col">
                  
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] font-bold text-gray-500 border border-white/10 px-2 py-1 rounded-full uppercase">
                      {car.category}
                    </span>
                    <span className="text-xl font-bold text-white">{car.price}₼ <span className="text-xs text-gray-500 font-normal">/gün</span></span>
                  </div>

                  <div className="relative h-48 w-full mb-6 flex items-center justify-center">
                    <img 
                      src={car.image} 
                      alt={car.name} 
                      className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" 
                    />
                  </div>

                  <div className="mt-auto">
                    <h3 className="text-xl font-bold text-white mb-4 group-hover:text-primary transition-colors">{car.name}</h3>
                    <div className="grid grid-cols-3 gap-2 border-t border-white/5 pt-4 text-gray-400 text-xs">
                      <div className="flex flex-col gap-1">
                        <Gauge size={14} className="text-primary"/> {car.specs.speed}
                      </div>
                      <div className="flex flex-col gap-1">
                         <Fuel size={14} className="text-primary"/> {car.specs.fuel}
                      </div>
                      <div className="flex flex-col gap-1">
                         <Zap size={14} className="text-primary"/> {car.specs.engine}
                      </div>
                    </div>
                  </div>

                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {filteredCars.length === 0 && (
           <div className="py-20 text-center text-gray-500">
             <Search size={48} className="mx-auto mb-4 opacity-20" />
             Bu kateqoriyada hələki avtomobil yoxdur.
           </div>
        )}
      </section>

      <Footer />
    </main>
  );
}