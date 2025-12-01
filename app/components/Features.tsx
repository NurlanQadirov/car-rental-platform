"use client";
import { motion } from "framer-motion";
import { ShieldCheck, Clock, MapPin, Sparkles, Key, ArrowRight } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Tam Kasko Sığorta",
    description: "Heç bir risk yoxdur. Avtomobillərimiz tam paket sığorta ilə təqdim olunur.",
    gradient: "from-blue-500/20 to-purple-500/20",
    iconColor: "text-blue-400",
  },
  {
    icon: MapPin,
    title: "VIP Çatdırılma",
    description: "Hava limanında və ya otelinizin qapısında qarşılanma. Siz gəlməyin, biz gələk.",
    gradient: "from-emerald-500/20 to-teal-500/20",
    iconColor: "text-emerald-400",
  },
  {
    icon: Clock,
    title: "24/7 Konsyerj",
    description: "Gecənin bir yarısı olsa belə, şəxsi meneceriniz bir zəng qədər uzaqdadır.",
    gradient: "from-orange-500/20 to-red-500/20",
    iconColor: "text-orange-400",
  },
  {
    icon: Sparkles,
    title: "Kristal Təmizlik",
    description: "Hər kirayədən əvvəl peşəkar deteylinq və dezinfeksiya olunur.",
    gradient: "from-pink-500/20 to-rose-500/20",
    iconColor: "text-pink-400",
  },
];

export default function Features() {
  return (
    <section className="py-32 bg-[#020202] relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gray-500 text-sm font-medium tracking-[0.3em] uppercase"
          >
            Premium Services
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mt-4"
          >
            SƏYAHƏTİNİZİ <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-600">
              MÜKƏMMƏLLƏŞDİRİN
            </span>
          </motion.h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative h-full"
            >
              <div className="relative h-full bg-[#080808] border border-white/5 p-8 rounded-3xl overflow-hidden hover:border-white/10 transition-colors duration-500">
                
                {/* Hover Gradient Glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div className="relative z-10 flex flex-col h-full">
                  {/* Icon Box */}
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                    <feature.icon size={28} className={feature.iconColor} />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:translate-x-1 transition-transform duration-300">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                    {feature.description}
                  </p>

                  {/* Small Arrow */}
                  <div className="flex items-center gap-2 text-xs font-bold text-gray-600 uppercase tracking-wider group-hover:text-white transition-colors">
                    Ətraflı <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Banner */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="mt-20 relative rounded-3xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-black border border-white/10 rounded-3xl" />
          <div className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="p-4 bg-white/10 rounded-full backdrop-blur-md">
                <Key size={32} className="text-primary" />
              </div>
              <div>
                <h4 className="text-2xl font-bold text-white mb-1">Depozitsiz & Sənədsiz?</h4>
                <p className="text-gray-400">Korporativ müştərilər üçün xüsusi imtiyazlar paketi.</p>
              </div>
            </div>
            <button className="bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-primary transition-colors whitespace-nowrap w-full md:w-auto">
              Paketi İncələ
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}