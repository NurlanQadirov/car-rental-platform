"use client";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="bg-[#020202] min-h-screen flex flex-col">
      <Navbar />

      <section className="pt-40 pb-24 container mx-auto px-4 flex-grow">
        <div className="text-center mb-20">
          <span className="text-primary tracking-[0.2em] text-sm font-bold uppercase">
             Bizimlə Əlaqə
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mt-4 mb-6">
             SİZİ GÖZLƏYİRİK
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
             Sualınız var? Ofisimizə yaxınlaşın və ya birbaşa zəng edin. 
             Komandamız sizə kömək etməkdən məmnunluq duyar.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          
          {/* Card 1 - Phone */}
          <div className="bg-[#080808] p-10 rounded-[2rem] border border-white/5 flex flex-col items-center text-center group hover:border-primary/30 transition-colors">
             <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <Phone size={32} />
             </div>
             <h3 className="text-2xl font-bold text-white mb-2">Zəng Edin</h3>
             <p className="text-gray-400 mb-6">7/24 Aktivdir</p>
             <Link href="tel:+994501234567" className="text-2xl font-bold text-white hover:text-primary transition-colors">
                +994 50 123 45 67
             </Link>
          </div>

          {/* Card 2 - Address */}
          <div className="bg-[#080808] p-10 rounded-[2rem] border border-white/5 flex flex-col items-center text-center group hover:border-primary/30 transition-colors">
             <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <MapPin size={32} />
             </div>
             <h3 className="text-2xl font-bold text-white mb-2">Ünvan</h3>
             <p className="text-gray-400 mb-6">Ofisimizə yaxınlaşın</p>
             <p className="text-xl text-white font-medium">
                Port Baku Towers, <br/> Üzeyir Hacıbəyov 153
             </p>
          </div>

           {/* Card 3 - Email */}
           <div className="bg-[#080808] p-10 rounded-[2rem] border border-white/5 flex flex-col items-center text-center group hover:border-primary/30 transition-colors">
             <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <Mail size={32} />
             </div>
             <h3 className="text-2xl font-bold text-white mb-2">Email</h3>
             <p className="text-gray-400 mb-6">Bizə yazın</p>
             <Link href="mailto:info@rentcarbaku.az" className="text-xl text-white font-medium hover:text-primary transition-colors">
                info@rentcarbaku.az
             </Link>
          </div>

        </div>

        {/* Map Section */}
<div className="w-full h-[450px] bg-[#111] rounded-[2.5rem] border border-white/10 overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-700">
    <iframe 
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3039.428674992661!2d49.85175907655519!3d40.37719085804673!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40307d079efb5163%3A0xc20aa51a5f0f5e01!2sPort%20Baku%20Towers!5e0!3m2!1sen!2saz!4v1709564821544!5m2!1sen!2saz" 
      width="100%" 
      height="100%" 
      style={{ border: 0 }} 
      allowFullScreen={true} 
      loading="lazy" 
      referrerPolicy="no-referrer-when-downgrade"
      className="filter invert-[0.9] hue-rotate-180" 
    ></iframe>
</div>

      </section>

      <Footer />
    </main>
  );
}