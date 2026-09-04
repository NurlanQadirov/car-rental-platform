"use client";
import { motion } from "framer-motion";
import { Phone, MapPin, Clock } from "lucide-react";
import { copy, type SeoLocale } from "@/lib/seo";
import type { SiteContact } from "@/lib/queries";

interface ContactClientProps {
  dict: {
    title: string;
    subtitle: string;
    address_title: string;
    phone_title: string;
    work_hours_title: string;
    work_hours: string;
  };
  lang?: SeoLocale;
  /** Bazadan gələn əlaqə məlumatı (ünvan, telefon). */
  contact: SiteContact;
}

export default function ContactClient({
  dict,
  lang = "az",
  contact,
}: ContactClientProps) {
  const c = copy(lang);

  return (
    <div className="pt-32 pb-24 container mx-auto px-4">
      {/* Başlıq */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{dict.title}</h1>
        <p className="text-gray-400">{dict.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
        
        {/* SOL TƏRƏF - Əlaqə Məlumatları */}
        <motion.div 
          initial={{ x: -50, opacity: 0 }} 
          animate={{ x: 0, opacity: 1 }} 
          className="space-y-6 flex flex-col justify-center"
        >
          {/* Ünvan */}
          <div className="bg-[#080808] p-8 rounded-3xl border border-white/5 flex items-start gap-5 hover:border-primary/20 transition-colors group">
            <div className="p-4 bg-white/5 rounded-2xl text-primary group-hover:bg-primary group-hover:text-black transition-colors">
              <MapPin size={28} aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-white font-bold mb-2 text-lg">{dict.address_title}</h2>
              <address className="text-gray-400 leading-relaxed not-italic">{contact.address}</address>
            </div>
          </div>

          {/* Telefon */}
          <div className="bg-[#080808] p-8 rounded-3xl border border-white/5 flex items-start gap-5 hover:border-primary/20 transition-colors group">
            <div className="p-4 bg-white/5 rounded-2xl text-primary group-hover:bg-primary group-hover:text-black transition-colors">
              <Phone size={28} aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-white font-bold mb-2 text-lg">{dict.phone_title}</h2>
              <p className="text-gray-400 text-xl font-medium">
                <a href={`tel:${contact.phoneE164}`} aria-label={c.aria.phone}>{contact.phone}</a>
              </p>
            </div>
          </div>

          {/* İş Saatları */}
          <div className="bg-[#080808] p-8 rounded-3xl border border-white/5 flex items-start gap-5 hover:border-primary/20 transition-colors group">
            <div className="p-4 bg-white/5 rounded-2xl text-primary group-hover:bg-primary group-hover:text-black transition-colors">
              <Clock size={28} aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-white font-bold mb-2 text-lg">{dict.work_hours_title}</h2>
              <p className="text-gray-400">{dict.work_hours}</p>
            </div>
          </div>
        </motion.div>

        {/* SAĞ TƏRƏF - XƏRİTƏ (MAP) */}
        <motion.div 
          initial={{ x: 50, opacity: 0 }} 
          animate={{ x: 0, opacity: 1 }} 
          transition={{ delay: 0.2 }}
          className="h-full min-h-[400px] bg-[#0E0E0E] rounded-3xl border border-white/5 overflow-hidden relative"
        >
          {/* Google Maps Embed */}
          <iframe
            title={c.aria.map}
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3039.428490145672!2d49.8517578!3d40.3771908!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40307d079efb5163%3A0xc20aa51a5f0b5e01!2sPort%20Baku%20Towers!5e0!3m2!1sen!2saz!4v1710000000000!5m2!1sen!2saz"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }} // Xəritəni qaranlıq (dark mode) etmək üçün filtr
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0"
          ></iframe>
        </motion.div>

      </div>
    </div>
  );
}