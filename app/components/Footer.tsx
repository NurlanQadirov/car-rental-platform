"use client";
import { Car, MapPin, Phone, Mail } from "lucide-react";
import { FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa"; 
import Link from "next/link";

interface FooterProps {
  dict: {
    desc: string;
    company: string;
    contact: string;
    rights: string;
    terms: string;
    write_us: string;
  };
}

export default function Footer({ dict }: FooterProps) {
  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-24 pb-10 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full text-center pointer-events-none select-none">
        <h1 className="text-[15vw] font-bold text-white/[0.02] leading-none tracking-tighter">
          RENTCAR
        </h1>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-20">
          
          <div className="lg:col-span-5 space-y-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-lg">
                <Car className="h-6 w-6 text-black" />
              </div>
              <span className="text-2xl font-bold text-white tracking-wide">
                RentCar<span className="text-primary">Baku</span>
              </span>
            </Link>
            <p className="text-gray-400 text-lg leading-relaxed max-w-md">
              {dict.desc}
            </p>
            
            <div className="flex gap-4">
              <a href="#" className="group w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 transition-all duration-300 hover:border-pink-500 hover:bg-gradient-to-tr hover:from-yellow-400 hover:via-red-500 hover:to-purple-500 hover:-translate-y-1">
                <FaInstagram size={22} className="text-gray-400 group-hover:text-white transition-colors" />
              </a>
              <a href="#" className="group w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 transition-all duration-300 hover:border-[#0077b5] hover:bg-[#0077b5] hover:-translate-y-1">
                <FaLinkedin size={22} className="text-gray-400 group-hover:text-white transition-colors" />
              </a>
              <a href="https://wa.me/994500000000" target="_blank" className="group w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 transition-all duration-300 hover:border-[#25D366] hover:bg-[#25D366] hover:-translate-y-1">
                <FaWhatsapp size={22} className="text-gray-400 group-hover:text-white transition-colors" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-white font-bold mb-8">{dict.company}</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link href="/about" className="hover:text-primary transition-colors">Haqqımızda</Link></li>
              <li><Link href="/cars" className="hover:text-primary transition-colors">Avtomobillər</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Xidmətlər</Link></li>
              <li><Link href="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <h4 className="text-white font-bold mb-8">{dict.contact}</h4>
            <ul className="space-y-6 text-gray-400">
              <li className="flex items-start gap-4">
                <MapPin className="text-primary shrink-0 mt-1" />
                <span>Bakı şəhəri, Port Baku Towers, <br /> Üzeyir Hacıbəyov küç. 153</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="text-primary shrink-0" />
                <span className="text-white text-lg font-medium">+994 50 123 45 67</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="text-primary shrink-0" />
                <span>info@rentcarbaku.az</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
          <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-4">
            <p>© 2025 RentCarBaku. {dict.rights}</p>
            <span className="hidden md:inline text-white/20">|</span>
            <div className="flex items-center gap-1">
               <span>Designed & Developed by</span>
               <a href="https://webnest.az" target="_blank" rel="noopener noreferrer" className="font-bold text-gray-500 hover:text-white transition-colors">
                 Webnest
               </a>
            </div>
          </div>
          
          <div className="flex gap-8">
            <Link href="/terms" className="hover:text-white transition">{dict.terms}</Link>
            <Link href="/contact" className="hover:text-white transition">{dict.write_us}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}