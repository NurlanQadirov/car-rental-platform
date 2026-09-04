"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { copy, type SeoLocale } from "@/lib/seo";
import type { FaqView } from "@/lib/queries";


interface FaqProps {
  dict: {
    title: string;
    desc: string;
  };
  lang?: SeoLocale;
  /**
   * Suallar bazadan gəlir (`Faq` modeli) — beləliklə səhifədəki mətn və
   * `FAQPage` JSON-LD sxemi həmişə eyni mənbədən qidalanır.
   */
  items: FaqView[];
}

export default function Faq({ dict, lang = "az", items }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const c = copy(lang);

  return (
    <section className="py-32 bg-[#020202]">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white">{dict.title}</h2>
          <p className="text-gray-500 mt-2">{dict.desc}</p>
        </div>
        
        <div className="space-y-2">
          {items.map((faq, index) => (
            <div key={faq.id} className="border-b border-white/10">
              <h3>
                <button
                  type="button"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-answer-${index}`}
                  id={`faq-question-${index}`}
                  aria-label={c.aria.faqToggle(faq.question)}
                  className="w-full flex items-center justify-between py-6 text-left group"
                >
                  <span className={`text-lg font-medium transition-colors ${openIndex === index ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>
                    {faq.question}
                  </span>
                  <span aria-hidden="true" className={`transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-primary' : 'text-gray-600'}`}>
                    {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                  </span>
                </button>
              </h3>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    id={`faq-answer-${index}`}
                    role="region"
                    aria-labelledby={`faq-question-${index}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-8 text-gray-500 leading-relaxed max-w-2xl">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}