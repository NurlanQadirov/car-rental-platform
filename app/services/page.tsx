"use client";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Plane, User, Gem, Briefcase, Car, Users } from "lucide-react";

const services = [
  {
    icon: Plane,
    title: "Hava Limanı Transferi",
    desc: "Sizi və ya qonaqlarınızı hava limanında VIP qarşılayırıq. Gözləmə müddəti və baqaj köməyi daxildir.",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop"
  },
  {
    icon: User,
    title: "Şəxsi Sürücü",
    desc: "Peşəkar, xarici dil bilən və səliqəli sürücülərimizlə şəhərdə rahat hərəkət edin.",
    image: "https://images.unsplash.com/photo-1549524570-5d6eb01e0647?q=80&w=2070&auto=format&fit=crop"
  },
  {
    icon: Gem,
    title: "Toy Karvanı",
    desc: "Ən özəl gününüz üçün ən dəbdəbəli avtomobillər. Gəlin maşını və kortej xidməti.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop"
  },
  {
    icon: Briefcase,
    title: "Korporativ İcarə",
    desc: "Şirkətlər üçün uzunmüddətli icarə və xüsusi qiymət paketləri. ƏDV daxil rəsmi sənədləşmə.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
  },
  {
    icon: Car,
    title: "Avtomobil Əvəzləmə",
    desc: "Öz avtomobiliniz təmirdədirsə, biz sizə eyni sinifdən olan müvəqqəti avtomobil təqdim edirik.",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=2070&auto=format&fit=crop"
  },
  {
    icon: Users,
    title: "Qrup Səfərləri",
    desc: "Nümayəndə heyətləri və turist qrupları üçün Mercedes V-Class və sprinter xidməti.",
    image: "https://images.unsplash.com/photo-1562920616-52f55dfcb694?q=80&w=2038&auto=format&fit=crop"
  }
];

export default function ServicesPage() {
  return (
    <main className="bg-[#020202] min-h-screen">
      <Navbar />

      <section className="pt-40 pb-20 container mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">XİDMƏTLƏRİMİZ</h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          Biz sadəcə avtomobil icarəyə vermirik, biz sizin vaxtınızı və rahatlığınızı dəyərləndiririk.
          Hər bir ehtiyacınız üçün xüsusi həll paketlərimiz var.
        </p>
      </section>

      <section className="container mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div key={i} className="group relative overflow-hidden rounded-[2rem] h-[400px] border border-white/10">
              
              {/* Image Background */}
              <img 
                src={service.image} 
                alt={service.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-80" />

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-primary mb-6 border border-white/20 group-hover:bg-primary group-hover:text-black transition-colors duration-300">
                  <service.icon size={28} />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  {service.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}