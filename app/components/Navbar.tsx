"use client";
import Link from "next/link";
import { Car, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-black/90 backdrop-blur-xl border-b border-white/10 py-4" 
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* LOGO - Daha "Brend" görünüşü */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className={`p-2.5 rounded-xl transition-all duration-300 ${scrolled ? 'bg-white text-black' : 'bg-white/10 text-white backdrop-blur-md border border-white/10'}`}>
              <Car className="h-7 w-7" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-extrabold text-white tracking-tight leading-none">
                RENTCAR<span className="text-primary">BAKU</span>
              </span>
              <span className="text-[10px] text-gray-400 uppercase tracking-[0.3em] font-medium group-hover:text-primary transition-colors">
                Luxury Fleet
              </span>
            </div>
          </Link>

          {/* DESKTOP MENU - Mərkəz */}
          <div className="hidden md:flex items-center gap-10 bg-black/20 backdrop-blur-md px-8 py-3 rounded-full border border-white/5">
            <Link href="/cars" className="text-sm font-medium text-gray-300 hover:text-white transition hover:scale-105 transform">
              Avtopark
            </Link>
            <Link href="/services" className="text-sm font-medium text-gray-300 hover:text-white transition hover:scale-105 transform">
              Xidmətlər
            </Link>
            <Link href="/blog" className="text-sm font-medium text-gray-300 hover:text-white transition hover:scale-105 transform">
              Blog
            </Link>
            <Link href="/about" className="text-sm font-medium text-gray-300 hover:text-white transition hover:scale-105 transform">
              Haqqımızda
            </Link>
            <Link href="/contact" className="text-sm font-medium text-gray-300 hover:text-white transition hover:scale-105 transform">
              Əlaqə
            </Link>
          </div>
          
         {/* Language Switcher - PREMIUM STYLE */}
          <div className="hidden lg:flex items-center gap-5 mr-8">
             {/* AZ - Aktiv olduğu üçün Parlaq Ağ */}
             <button className="text-white font-bold text-xs tracking-widest border-b-2 border-primary pb-0.5">
                AZ
             </button>
             
             {/* EN - Passiv olduğu üçün Boz */}
             <button className="text-white/50 font-medium text-xs tracking-widest hover:text-white transition-all duration-300">
                EN
             </button>
             
             {/* RU - Passiv */}
             <button className="text-white/50 font-medium text-xs tracking-widest hover:text-white transition-all duration-300">
                RU
             </button>
          </div>

          {/* Sağ Tərəf - WhatsApp CTA */}
          <div className="hidden md:block">
             <Link 
                href="https://wa.me/994500000000" 
                target="_blank"
                className="bg-white text-black px-6 py-3 rounded-full font-bold text-sm hover:bg-primary transition-all duration-300 flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_20px_rgba(212,175,55,0.6)]"
             >
                <FaWhatsapp size={20} />
                <span className="hidden lg:inline">Sifariş Et</span>
             </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white p-2">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      {isOpen && (
        <div className="md:hidden bg-black absolute w-full h-screen top-0 left-0 z-[60] flex flex-col items-center justify-center space-y-8">
            <button onClick={() => setIsOpen(false)} className="absolute top-6 right-6 text-gray-500">
                <X size={32} />
            </button>
            
            <Link href="/cars" onClick={() => setIsOpen(false)} className="text-3xl font-bold text-white hover:text-primary transition-colors">Avtopark</Link>
            <Link href="/services" onClick={() => setIsOpen(false)} className="text-3xl font-bold text-white hover:text-primary transition-colors">Xidmətlər</Link>
            <Link href="/blog" onClick={() => setIsOpen(false)} className="text-3xl font-bold text-white hover:text-primary transition-colors">Blog</Link>
            <Link href="/about" onClick={() => setIsOpen(false)} className="text-3xl font-bold text-white hover:text-primary transition-colors">Haqqımızda</Link>
            <Link href="/contact" onClick={() => setIsOpen(false)} className="text-3xl font-bold text-white hover:text-primary transition-colors">Əlaqə</Link>
            
            <Link href="https://wa.me/994500000000" className="mt-8">
              <button className="bg-primary text-black px-8 py-4 rounded-full font-bold text-xl">
                WhatsApp-a Yaz
              </button>
            </Link>
        </div>
      )}
    </motion.nav>
  );
}