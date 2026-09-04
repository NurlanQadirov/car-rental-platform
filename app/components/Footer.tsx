"use client";
import { Car, MapPin, Phone, Mail } from "lucide-react";
import { FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import Link from "next/link";
import { copy, type SeoLocale } from "@/lib/seo";
import type { SiteContact } from "@/lib/queries";

interface FooterProps {
  dict: {
    desc: string;
    company: string;
    contact: string;
    rights: string;
    terms: string;
    write_us: string;
  };
  /** Bütün daxili linklərin dil prefiksi alması üçün (yönləndirmə zənciri olmasın). */
  lang?: SeoLocale;
  /** Bazadan gələn əlaqə məlumatı — telefon, e-poçt, ünvan, sosial profillər. */
  contact: SiteContact;
}

/** Ünvanı iki sətrə bölür (footer-də əvvəlki kimi iki sətir görünsün). */
function addressLines(value: string): [string, string] {
  const cut = value.lastIndexOf(",");
  if (cut === -1) return [value, ""];
  return [`${value.slice(0, cut + 1)}`, value.slice(cut + 1).trim()];
}

/**
 * Sosial ikon. Link bazada təyin olunubsa `<a>`, olunmayıbsa eyni görünüşdə
 * `<span>` render olunur — `href="#"` kimi ölü linklər saytda qalmır.
 */
function SocialIcon({
  href,
  label,
  className,
  children,
}: {
  href: string;
  label: string;
  className: string;
  children: React.ReactNode;
}) {
  if (href === "") {
    return (
      <span aria-hidden="true" className={className}>
        {children}
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={className}
    >
      {children}
    </a>
  );
}

export default function Footer({ dict, lang = "az", contact }: FooterProps) {
  const c = copy(lang);
  const [addressTop, addressBottom] = addressLines(contact.address);

  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-24 pb-10 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full text-center pointer-events-none select-none">
        {/* Dekorativ arxa fon yazısı — başlıq deyil, ona görə <h1> yox <div>. */}
        <div aria-hidden="true" className="text-[15vw] font-bold text-white/[0.02] leading-none tracking-tighter">
          RENTCAR
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-20">

          <div className="lg:col-span-5 space-y-8">
            <Link href={`/${lang}`} aria-label={c.aria.homeLink} className="flex items-center gap-2">
              <div className="bg-primary p-2 rounded-lg">
                <Car className="h-6 w-6 text-black" aria-hidden="true" />
              </div>
              <span className="text-2xl font-bold text-white tracking-wide">
                RentCar<span className="text-primary">Baku</span>
              </span>
            </Link>
            <p className="text-gray-400 text-lg leading-relaxed max-w-md">
              {dict.desc}
            </p>

            <nav aria-label={c.aria.socialNav} className="flex gap-4">
              <SocialIcon href={contact.socials.instagram} label={c.aria.instagram} className="group w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 transition-all duration-300 hover:border-pink-500 hover:bg-gradient-to-tr hover:from-yellow-400 hover:via-red-500 hover:to-purple-500 hover:-translate-y-1">
                <FaInstagram size={22} aria-hidden="true" className="text-gray-400 group-hover:text-white transition-colors" />
              </SocialIcon>
              <SocialIcon href={contact.socials.linkedin} label={c.aria.linkedin} className="group w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 transition-all duration-300 hover:border-[#0077b5] hover:bg-[#0077b5] hover:-translate-y-1">
                <FaLinkedin size={22} aria-hidden="true" className="text-gray-400 group-hover:text-white transition-colors" />
              </SocialIcon>
              <SocialIcon href={`https://wa.me/${contact.whatsapp}`} label={c.aria.whatsapp} className="group w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 transition-all duration-300 hover:border-[#25D366] hover:bg-[#25D366] hover:-translate-y-1">
                <FaWhatsapp size={22} aria-hidden="true" className="text-gray-400 group-hover:text-white transition-colors" />
              </SocialIcon>
            </nav>
          </div>

          <nav aria-label={c.aria.footerNav} className="lg:col-span-2">
            <h2 className="text-white font-bold mb-8">{dict.company}</h2>
            <ul className="space-y-4 text-gray-400">
              <li><Link href={`/${lang}/about`} className="hover:text-primary transition-colors">{c.breadcrumb.about}</Link></li>
              <li><Link href={`/${lang}/cars`} className="hover:text-primary transition-colors">{c.breadcrumb.cars}</Link></li>
              <li><Link href={`/${lang}/services`} className="hover:text-primary transition-colors">{c.breadcrumb.services}</Link></li>
              <li><Link href={`/${lang}/blog`} className="hover:text-primary transition-colors">{c.breadcrumb.blog}</Link></li>
            </ul>
          </nav>

          <div className="lg:col-span-4 lg:col-start-9">
            <h2 className="text-white font-bold mb-8">{dict.contact}</h2>
            <ul className="space-y-6 text-gray-400">
              <li className="flex items-start gap-4">
                <MapPin className="text-primary shrink-0 mt-1" aria-hidden="true" />
                <address className="not-italic">{addressTop} <br /> {addressBottom}</address>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="text-primary shrink-0" aria-hidden="true" />
                <a href={`tel:${contact.phoneE164}`} aria-label={c.aria.phone} className="text-white text-lg font-medium">{contact.phone}</a>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="text-primary shrink-0" aria-hidden="true" />
                <a href={`mailto:${contact.email}`} aria-label={c.aria.email}>{contact.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
          <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-4">
            <p>© 2025 RentCarBaku. {dict.rights}</p>
            <span className="hidden md:inline text-white/20" aria-hidden="true">|</span>
            <div className="flex items-center gap-1">
               <span>Designed & Developed by</span>
               <a href="https://webnest.az" target="_blank" rel="noopener noreferrer" className="font-bold text-gray-500 hover:text-white transition-colors">
                 Webnest
               </a>
            </div>
          </div>

          <nav aria-label={c.aria.legalNav} className="flex gap-8">
            <Link href={`/${lang}/terms`} className="hover:text-white transition">{dict.terms}</Link>
            <Link href={`/${lang}/contact`} className="hover:text-white transition">{dict.write_us}</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
