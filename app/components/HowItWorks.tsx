"use client";
import { Search, CalendarCheck, CarFront } from "lucide-react";
import { motion } from "framer-motion";


interface HowItWorksProps {
  dict: {
    subtitle: string;
    title: string;
    step1_title: string;
    step1_desc: string;
    step2_title: string;
    step2_desc: string;
    step3_title: string;
    step3_desc: string;
  };
}

export default function HowItWorks({ dict }: HowItWorksProps) {

  const steps = [
    {
      icon: Search,
      title: dict.step1_title,
      desc: dict.step1_desc,
    },
    {
      icon: CalendarCheck,
      title: dict.step2_title,
      desc: dict.step2_desc,
    },
    {
      icon: CarFront,
      title: dict.step3_title,
      desc: dict.step3_desc,
    },
  ];

  return (
    <section className="py-24 bg-[#020202]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-gray-500 text-sm uppercase tracking-widest">{dict.subtitle}</span>
          <h2 className="text-3xl font-bold text-white mt-2">{dict.title}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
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