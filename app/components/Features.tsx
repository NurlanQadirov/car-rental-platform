"use client";
import { motion } from "framer-motion";
import { Key } from "lucide-react";
import ServiceIcon from "@/app/components/ServiceIcon";
import type { ServiceView } from "@/lib/queries";

interface FeaturesProps {
  dict: {
    subtitle: string;
    title_part1: string;
    title_part2: string;
    banner_title: string;
    banner_desc: string;
    banner_btn: string;
  };
  /**
   * Xidmətlər bazadan gəlir (`Service` modeli) — kartların mətni və
   * `Service` JSON-LD sxemi eyni mənbədən qidalanır.
   */
  services: ServiceView[];
}

/**
 * Kart rəng sxemləri — sırayla təkrarlanır.
 * Bazadakı xidmət sayı dəyişəndə də görünüş eyni qalsın deyə indeksə görə seçilir.
 */
const PALETTE = [
  { gradient: "from-blue-500/20 to-purple-500/20", iconColor: "text-blue-400" },
  { gradient: "from-emerald-500/20 to-teal-500/20", iconColor: "text-emerald-400" },
  { gradient: "from-orange-500/20 to-red-500/20", iconColor: "text-orange-400" },
  { gradient: "from-pink-500/20 to-rose-500/20", iconColor: "text-pink-400" },
];

export default function Features({ dict, services }: FeaturesProps) {
  const features = services.map((service, index) => ({
    id: service.id,
    icon: service.icon,
    title: service.title,
    description: service.description,
    ...PALETTE[index % PALETTE.length],
  }));

  return (
    <section className="py-32 bg-[#020202] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gray-500 text-sm font-medium tracking-[0.3em] uppercase"
          >
            {dict.subtitle}
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mt-4"
          >
            {dict.title_part1} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-600">
              {dict.title_part2}
            </span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative h-full"
            >
              <div className="relative h-full bg-[#080808] border border-white/5 p-8 rounded-3xl overflow-hidden hover:border-white/10 transition-colors duration-500">
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                    <ServiceIcon name={feature.icon} size={28} className={feature.iconColor} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:translate-x-1 transition-transform duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                    {feature.description}
                  </p>
                  
                 
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        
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
                <h4 className="text-2xl font-bold text-white mb-1">{dict.banner_title}</h4>
                <p className="text-gray-400">{dict.banner_desc}</p>
              </div>
            </div>
          
          </div>
        </motion.div>

      </div>
    </section>
  );
}