"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
import { LOCALES, copy, type LocalizedPaths, type SeoLocale } from "@/lib/seo";
import type { SiteContact } from "@/lib/queries";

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
  lang: SeoLocale;
  /** Bazadan gələn əlaqə məlumatı (WhatsApp düyməsi üçün). */
  contact: SiteContact;
  /**
   * Cari səhifənin hər dildəki DƏQİQ yolu (dil prefiksi olmadan).
   *
   * Slug-lar dilə görə fərqlidir (`/az/cars/ultra-luks` ↔ `/en/cars/ultra-luxury`),
   * ona görə sadə prefiks dəyişimi ("/az/..." → "/en/...") 301 yönləndirmə
   * yaradır. Detal səhifələri bu xəritəni ötürür və dil düymələri birbaşa
   * kanonik ünvana gedir — istifadəçi üçün bir addım az, crawler üçün
   * yönləndirməsiz hreflang cütü.
   *
   * Verilməsə (yolu bütün dillərdə eyni olan səhifələr) prefiks dəyişimi işləyir.
   */
  alternates?: LocalizedPaths;
}

export default function Navbar({ dict, lang, contact, alternates }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const c = copy(lang);

  /**
   * Dil dəyişdirərkən istifadəçi eyni səhifədə qalır (/en/cars -> /ru/cars).
   * Əvvəl bütün linklər ana səhifəyə aparırdı — bu, hreflang cütlərini zəiflədirdi.
   */
  const localeHref = (target: SeoLocale) => {
    // Səhifə öz yol xəritəsini veribsə birbaşa kanonik ünvana gedirik.
    if (alternates) return `/${target}${alternates[target] === "/" ? "" : alternates[target]}`;

    const segments = (pathname ?? `/${lang}`).split("/").filter(Boolean);
    if (segments.length > 0 && (LOCALES as readonly string[]).includes(segments[0])) {
      segments[0] = target;
      return `/${segments.join("/")}`;
    }
    return `/${target}`;
  };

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
        aria-label={c.aria.mainNav}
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
              aria-label={c.aria.homeLink}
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
            <nav aria-label={c.aria.languageSwitcher} className="hidden lg:flex items-center gap-5 mr-4">
              <Link href={localeHref("az")} hrefLang="az" aria-label={c.aria.switchTo("Azərbaycan")} aria-current={lang === 'az' ? "true" : undefined} className={`text-xs tracking-widest transition-all duration-300 ${lang === 'az' ? 'text-white font-bold border-b-2 border-primary pb-0.5' : 'text-white/50 font-medium hover:text-white'}`}>AZ</Link>
              <Link href={localeHref("en")} hrefLang="en" aria-label={c.aria.switchTo("English")} aria-current={lang === 'en' ? "true" : undefined} className={`text-xs tracking-widest transition-all duration-300 ${lang === 'en' ? 'text-white font-bold border-b-2 border-primary pb-0.5' : 'text-white/50 font-medium hover:text-white'}`}>EN</Link>
              <Link href={localeHref("ru")} hrefLang="ru" aria-label={c.aria.switchTo("Русский")} aria-current={lang === 'ru' ? "true" : undefined} className={`text-xs tracking-widest transition-all duration-300 ${lang === 'ru' ? 'text-white font-bold border-b-2 border-primary pb-0.5' : 'text-white/50 font-medium hover:text-white'}`}>RU</Link>
            </nav>

            {/* DESKTOP CTA - DÜZƏLİŞ */}
            <div className="hidden lg:block">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} transition={{ type: "spring", stiffness: 400, damping: 17 }}>
                <Link href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label={c.aria.whatsapp} className="relative overflow-hidden bg-white text-black px-6 py-3 rounded-full font-bold text-sm flex items-center gap-2 shadow-[0_0_15px_rgba(255,255,255,0.3)] hover:shadow-[0_0_25px_rgba(212,175,55,0.6)] hover:bg-primary transition-colors duration-300 group">
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-[150%] group-hover:animate-shine z-10 pointer-events-none" />
                  <FaWhatsapp size={20} aria-hidden="true" className="text-[#25D366] group-hover:text-black transition-colors duration-300" />
                  <span className="hidden xl:inline relative z-20">{dict.cta_btn}</span>
                </Link>
              </motion.div>
            </div>

            {/* MOBILE & TABLET MENU TOGGLE */}

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label={c.aria.openMenu}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              className={`lg:hidden text-white p-2 z-[70] relative transition-opacity duration-300 ${
                isOpen ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
            >
              <Menu size={28} aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            variants={menuVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="lg:hidden fixed inset-0 w-full h-[100dvh] bg-black/98 backdrop-blur-3xl z-[80] flex flex-col items-center justify-center"
          >
            <motion.button
              type="button"
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.4 }}
              onClick={() => setIsOpen(false)}
              aria-label={c.aria.closeMenu}
              className="absolute top-6 right-6 text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X size={32} aria-hidden="true" />
            </motion.button>

            <nav aria-label={c.aria.mainNav} className="flex flex-col items-center gap-6 w-full px-6">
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
            </nav>

            <motion.div variants={linkVariants} role="navigation" aria-label={c.aria.languageSwitcher} className="flex items-center gap-8 py-8 mt-4 border-t border-white/10 w-1/2 justify-center">
              <Link href={localeHref("az")} hrefLang="az" aria-label={c.aria.switchTo("Azərbaycan")} aria-current={lang === 'az' ? "true" : undefined} className={`font-bold text-xl ${lang === 'az' ? 'text-primary border-b-2 border-primary' : 'text-gray-500'}`}>AZ</Link>
              <Link href={localeHref("en")} hrefLang="en" aria-label={c.aria.switchTo("English")} aria-current={lang === 'en' ? "true" : undefined} className={`font-bold text-xl ${lang === 'en' ? 'text-primary border-b-2 border-primary' : 'text-gray-500'}`}>EN</Link>
              <Link href={localeHref("ru")} hrefLang="ru" aria-label={c.aria.switchTo("Русский")} aria-current={lang === 'ru' ? "true" : undefined} className={`font-bold text-xl ${lang === 'ru' ? 'text-primary border-b-2 border-primary' : 'text-gray-500'}`}>RU</Link>
            </motion.div>

            <motion.div variants={linkVariants}>
              <Link href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label={c.aria.whatsapp} onClick={() => setIsOpen(false)}>
                <button type="button" className="bg-primary text-black px-12 py-4 rounded-full font-bold text-xl flex items-center gap-3 active:scale-95 transition-transform hover:shadow-[0_0_25px_rgba(212,175,55,0.4)]">
                  <FaWhatsapp size={28} aria-hidden="true" />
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