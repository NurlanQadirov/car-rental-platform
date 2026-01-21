"use client";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
  Variants,
} from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

interface NavbarProps {
  dict: {
    home: string;
    cars: string;
    services: string;
    blog: string;
    contact: string;
    about: string;
    cta_btn: string;
  };
  lang: string;
}

export default function Navbar({ dict, lang }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const menuVariants: Variants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        duration: 0.3,
        when: "beforeChildren",
        staggerChildren: 0.1,
      },
    },
    exit: {
      opacity: 0,
      transition: {
        duration: 0.3,
        when: "afterChildren",
        staggerChildren: 0.05,
        staggerDirection: -1,
      },
    },
  };

  const linkVariants: Variants = {
    initial: { y: 30, opacity: 0 },
    animate: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 300, damping: 20 },
    },
    exit: { y: 20, opacity: 0 },
  };

  return (
    <>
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
            {/* LOGO */}
            <Link
              href={`/${lang}`}
              className="flex items-center gap-3 group relative z-[70]"
            >
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white tracking-wide leading-none font-sans">
                  RENTCAR
                  <span className="text-primary font-extrabold">BAKU</span>
                </span>
                <span className="text-[9px] text-gray-400 uppercase tracking-[0.35em] group-hover:text-white transition-colors mt-1">
                  Luxury Fleet
                </span>
              </div>
            </Link>

            {/* DESKTOP MENU */}
           
            <div className="hidden lg:flex items-center gap-8 bg-black/40 backdrop-blur-md px-8 py-3 rounded-full border border-white/10">
              <Link href={`/${lang}`} className="text-sm font-medium text-white hover:text-primary transition hover:scale-105 transform">{dict.home}</Link>
              <Link href={`/${lang}/cars`} className="text-sm font-medium text-gray-300 hover:text-white transition hover:scale-105 transform">{dict.cars}</Link>
              <Link href={`/${lang}/services`} className="text-sm font-medium text-gray-300 hover:text-white transition hover:scale-105 transform">{dict.services}</Link>
              <Link href={`/${lang}/blog`} className="text-sm font-medium text-gray-300 hover:text-white transition hover:scale-105 transform">{dict.blog}</Link>
              <Link href={`/${lang}/about`} className="text-sm font-medium text-gray-300 hover:text-white transition hover:scale-105 transform">{dict.about}</Link>
              <Link href={`/${lang}/contact`} className="text-sm font-medium text-gray-300 hover:text-white transition hover:scale-105 transform">{dict.contact}</Link>
            </div>

            {/* Language Switcher  */}
            <div className="hidden lg:flex items-center gap-5 mr-4">
              <Link href="/az" className={`text-xs tracking-widest transition-all duration-300 ${lang === 'az' ? 'text-white font-bold border-b-2 border-primary pb-0.5' : 'text-white/50 font-medium hover:text-white'}`}>AZ</Link>
              <Link href="/en" className={`text-xs tracking-widest transition-all duration-300 ${lang === 'en' ? 'text-white font-bold border-b-2 border-primary pb-0.5' : 'text-white/50 font-medium hover:text-white'}`}>EN</Link>
              <Link href="/ru" className={`text-xs tracking-widest transition-all duration-300 ${lang === 'ru' ? 'text-white font-bold border-b-2 border-primary pb-0.5' : 'text-white/50 font-medium hover:text-white'}`}>RU</Link>
            </div>

            {/* DESKTOP CTA - DÜZƏLİŞ */}
            <div className="hidden lg:block">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} transition={{ type: "spring", stiffness: 400, damping: 17 }}>
                <Link href="https://wa.me/994500000000" target="_blank" className="relative overflow-hidden bg-white text-black px-6 py-3 rounded-full font-bold text-sm flex items-center gap-2 shadow-[0_0_15px_rgba(255,255,255,0.3)] hover:shadow-[0_0_25px_rgba(212,175,55,0.6)] hover:bg-primary transition-colors duration-300 group">
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-[150%] group-hover:animate-shine z-10 pointer-events-none" />
                  <FaWhatsapp size={20} className="text-[#25D366] group-hover:text-black transition-colors duration-300" />
                  <span className="hidden xl:inline relative z-20">{dict.cta_btn}</span>
                </Link>
              </motion.div>
            </div>

            {/* MOBILE & TABLET MENU TOGGLE */}
            
            <button
              onClick={() => setIsOpen(true)}
              className={`lg:hidden text-white p-2 z-[70] relative transition-opacity duration-300 ${
                isOpen ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="lg:hidden fixed inset-0 w-full h-[100dvh] bg-black/98 backdrop-blur-3xl z-[80] flex flex-col items-center justify-center"
          >
            <motion.button
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.4 }}
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X size={32} />
            </motion.button>

            <div className="flex flex-col items-center gap-6 w-full px-6">
              {[
                { href: `/${lang}`, label: dict.home },
                { href: `/${lang}/cars`, label: dict.cars },
                { href: `/${lang}/services`, label: dict.services },
                { href: `/${lang}/blog`, label: dict.blog },
                { href: `/${lang}/about`, label: dict.about },
                { href: `/${lang}/contact`, label: dict.contact },
              ].map((link, idx) => (
                <motion.div key={idx} variants={linkVariants} className="w-full text-center">
                  <Link href={link.href} onClick={() => setIsOpen(false)} className="text-3xl font-bold text-white hover:text-primary transition-colors block py-1">
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div variants={linkVariants} className="flex items-center gap-8 py-8 mt-4 border-t border-white/10 w-1/2 justify-center">
              <Link href="/az" className={`font-bold text-xl ${lang === 'az' ? 'text-primary border-b-2 border-primary' : 'text-gray-500'}`}>AZ</Link>
              <Link href="/en" className={`font-bold text-xl ${lang === 'en' ? 'text-primary border-b-2 border-primary' : 'text-gray-500'}`}>EN</Link>
              <Link href="/ru" className={`font-bold text-xl ${lang === 'ru' ? 'text-primary border-b-2 border-primary' : 'text-gray-500'}`}>RU</Link>
            </motion.div>

            <motion.div variants={linkVariants}>
              <Link href="https://wa.me/994500000000" onClick={() => setIsOpen(false)}>
                <button className="bg-primary text-black px-12 py-4 rounded-full font-bold text-xl flex items-center gap-3 active:scale-95 transition-transform hover:shadow-[0_0_25px_rgba(212,175,55,0.4)]">
                  <FaWhatsapp size={28} />
                  WhatsApp
                </button>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}