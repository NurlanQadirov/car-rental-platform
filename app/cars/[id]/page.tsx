"use client";
import { useParams } from "next/navigation";
import { cars } from "@/app/data"; // Bayaq yaratdığımız data faylı
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { motion } from "framer-motion";
import { ArrowLeft, Check, Fuel, Gauge, Zap, Calendar, Phone } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function CarDetails() {
  const params = useParams();
  // URL-dən gələn ID-ni tapırıq (Məsələn: cars/1)
  const car = cars.find((c) => c.id === Number(params.id));

  if (!car) {
    return <div className="text-white text-center pt-40">Maşın tapılmadı...</div>;
  }

  return (
    <main className="bg-[#020202] min-h-screen">
      <Navbar />

      <div className="pt-32 pb-20 container mx-auto px-4">
        {/* Geri Düyməsi */}
        <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
          <ArrowLeft size={20} /> Geri Qayıt
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* SOL TƏRƏF - ŞƏKİL */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            {/* Arxa Fon İşığı */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-b from-white/5 to-transparent rounded-full blur-[60px] -z-10" />
            
            <img 
              src={car.image} 
              alt={car.name} 
              className="w-full h-auto object-contain drop-shadow-2xl z-10"
            />
            
            {/* Alt Kölgə */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-16 bg-black/50 blur-[40px] rounded-full -z-10" />
          </motion.div>

          {/* SAĞ TƏRƏF - MƏLUMATLAR */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <span className="text-primary tracking-[0.2em] text-sm font-bold uppercase border border-primary/20 px-3 py-1 rounded-full bg-primary/10">
                {car.category}
              </span>
              <h1 className="text-4xl md:text-6xl font-bold text-white mt-4 mb-2">
                {car.name}
              </h1>
              <p className="text-gray-400 leading-relaxed text-lg">
                {car.description}
              </p>
            </div>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#080808] p-4 rounded-2xl border border-white/5 flex items-center gap-4">
                <div className="p-3 bg-white/5 rounded-xl text-primary"><Gauge size={20} /></div>
                <div>
                  <p className="text-gray-500 text-xs uppercase">0-100 km/s</p>
                  <p className="text-white font-bold">{car.specs.speed}</p>
                </div>
              </div>
              <div className="bg-[#080808] p-4 rounded-2xl border border-white/5 flex items-center gap-4">
                <div className="p-3 bg-white/5 rounded-xl text-primary"><Fuel size={20} /></div>
                <div>
                  <p className="text-gray-500 text-xs uppercase">Yanacaq</p>
                  <p className="text-white font-bold">{car.specs.fuel}</p>
                </div>
              </div>
              <div className="bg-[#080808] p-4 rounded-2xl border border-white/5 flex items-center gap-4">
                <div className="p-3 bg-white/5 rounded-xl text-primary"><Zap size={20} /></div>
                <div>
                  <p className="text-gray-500 text-xs uppercase">Mühərrik</p>
                  <p className="text-white font-bold">{car.specs.engine}</p>
                </div>
              </div>
              <div className="bg-[#080808] p-4 rounded-2xl border border-white/5 flex items-center gap-4">
                <div className="p-3 bg-white/5 rounded-xl text-primary"><Calendar size={20} /></div>
                <div>
                  <p className="text-gray-500 text-xs uppercase">Buraxılış</p>
                  <p className="text-white font-bold">{car.specs.year}</p>
                </div>
              </div>
            </div>

            {/* Qiymət və Sifariş */}
            <div className="bg-[#111] p-6 rounded-3xl border border-white/10 mt-8">
              <div className="flex justify-between items-end mb-6">
                <div>
                  <p className="text-gray-400">Günlük İcarə Haqqı</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-white">{car.price}₼</span>
                    <span className="text-gray-500">/gün</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                   <span className="flex items-center gap-1 text-green-500 text-sm"><Check size={14} /> Mövcuddur</span>
                   <span className="text-gray-500 text-xs">Depozit yoxdur</span>
                </div>
              </div>

              {/* WhatsApp Linki - Dinamik */}
              <Link 
                href={`https://wa.me/994500000000?text=Salam, mən ${car.name} icarə etmək istəyirəm.`}
                target="_blank"
                className="w-full bg-primary text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-yellow-500 transition-colors"
              >
                <Phone size={20} />
                WhatsApp İlə Sifariş Et
              </Link>
              <p className="text-center text-gray-600 text-xs mt-3">
                Sifariş üçün sadəcə düyməyə basın, menecer cavab verəcək.
              </p>
            </div>

          </motion.div>
        </div>
      </div>
      
      <Footer />
    </main>
  );
}