"use client";
import { Search, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export default function SearchFilter() {
  return (
    // DƏYİŞİKLİK: pt-24 (yuxarıdan boşluq), pb-0 (aşağıdan boşluq YOXDUR)
    // Border silindi ki, aşağıdakı hissə ilə birləşsin
    <section className="relative z-30 pt-24 pb-0 bg-[#020202] px-4">
      <div className="container mx-auto">
        
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-white">Sürətli Axtarış</h2>
        </div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-[#080808] border border-white/10 rounded-3xl p-6 md:p-8 max-w-5xl mx-auto"
        >
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
            
            {/* Marka Seçimi */}
            <div className="w-full relative group">
              <label className="text-xs text-gray-400 uppercase tracking-wider ml-4 mb-2 block font-bold">Marka</label>
              <div className="relative">
                <select className="w-full bg-[#111] text-white h-14 pl-6 pr-10 rounded-2xl border border-white/10 appearance-none focus:outline-none focus:border-primary transition-colors cursor-pointer hover:border-white/30">
                  <option>Bütün Markalar</option>
                  <option>Mercedes-Benz</option>
                  <option>Porsche</option>
                  <option>BMW</option>
                  <option>Rolls-Royce</option>
                  <option>Lamborghini</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={20} />
              </div>
            </div>

            {/* Sinif Seçimi */}
            <div className="w-full relative group">
              <label className="text-xs text-gray-400 uppercase tracking-wider ml-4 mb-2 block font-bold">Kateqoriya</label>
              <div className="relative">
                <select className="w-full bg-[#111] text-white h-14 pl-6 pr-10 rounded-2xl border border-white/10 appearance-none focus:outline-none focus:border-primary transition-colors cursor-pointer hover:border-white/30">
                  <option>Hamısı</option>
                  <option>SUV (Cip)</option>
                  <option>Sport</option>
                  <option>Business</option>
                  <option>Luxury</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={20} />
              </div>
            </div>

            {/* Qiymət Aralığı */}
            <div className="w-full relative group">
              <label className="text-xs text-gray-400 uppercase tracking-wider ml-4 mb-2 block font-bold">Büdcə (Günlük)</label>
              <div className="relative">
                <select className="w-full bg-[#111] text-white h-14 pl-6 pr-10 rounded-2xl border border-white/10 appearance-none focus:outline-none focus:border-primary transition-colors cursor-pointer hover:border-white/30">
                  <option>Fərq etməz</option>
                  <option>200₼ - 400₼</option>
                  <option>400₼ - 700₼</option>
                  <option>700₼ - 1500₼</option>
                  <option>1500₼ +</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={20} />
              </div>
            </div>

            {/* Axtar Düyməsi */}
            <div className="w-full md:w-auto mt-6 md:mt-0">
               <button className="w-full md:w-auto h-14 px-10 bg-white text-black font-bold rounded-2xl hover:bg-primary transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:-translate-y-1">
                 <Search size={20} />
                 <span>Axtar</span>
               </button>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}