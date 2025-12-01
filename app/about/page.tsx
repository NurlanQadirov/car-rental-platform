"use client";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { Trophy, Users, Globe, History } from "lucide-react";

const stats = [
  { label: "İllik Təcrübə", value: "8+", icon: History },
  { label: "Məmnun Müştəri", value: "2.5k", icon: Users },
  { label: "Premium Avtopark", value: "50+", icon: Trophy },
  { label: "Xidmət Nöqtəsi", value: "4", icon: Globe },
];

export default function AboutPage() {
  return (
    <main className="bg-[#020202] min-h-screen">
      <Navbar />

      {/* Hero Text */}
      <section className="pt-40 pb-20 container mx-auto px-4 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold text-white mb-8"
        >
          BİZİM <span className="text-gray-600">HEKAYƏMİZ</span>
        </motion.h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
          RentCarBaku sadəcə bir icarə şirkəti deyil. Biz 2017-ci ildən bəri Bakıda premium mobillik standartlarını təyin edirik. Məqsədimiz sizə sadəcə avtomobil vermək yox, unudulmaz bir təcrübə yaşatmaqdır.
        </p>
      </section>

      {/* Stats Grid */}
      <section className="py-20 bg-[#080808] border-y border-white/5">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto bg-white/5 rounded-2xl flex items-center justify-center mb-4 text-primary">
                <stat.icon size={32} />
              </div>
              <h3 className="text-4xl font-bold text-white mb-2">{stat.value}</h3>
              <p className="text-gray-500 uppercase tracking-wider text-xs">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-24 container mx-auto px-4">
        <div className="bg-[#111] rounded-[3rem] p-8 md:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] -z-0" />
          
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Niyə Premium?</h2>
            <div className="space-y-6 text-gray-400">
              <p>
                Biz inanırıq ki, hər bir səfər xüsusi olmalıdır. İstər iş görüşməsi olsun, istərsə də həftəsonu gəzintisi - sürdüyünüz avtomobil sizin statusunuzu və zövqünüzü əks etdirməlidir.
              </p>
              <p>
                Avtoparkımızda olan hər bir avtomobil xüsusi diqqətlə seçilir, hər kirayədən sonra deteylinq olunur və texniki baxışdan keçirilir. Bizim üçün keyfiyyət kəmiyyətdən üstündür.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}