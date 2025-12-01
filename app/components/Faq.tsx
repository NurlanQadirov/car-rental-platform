"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  { question: "İcarə üçün hansı sənədlər lazımdır?", answer: "Sadəcə şəxsiyyət vəsiqəsi və sürücülük vəsiqəsi kifayətdir. Xarici vətəndaşlar üçün pasport tələb olunur." },
  { question: "Depozit məbləği nə qədərdir?", answer: "Bizim şirkətdə əksər avtomobillər üçün depozit tələb olunmur. Yalnız Premium sinif avtomobillər üçün simvolik bloklama ola bilər." },
  { question: "Avtomobili başqa yerdə təhvil verə bilərəm?", answer: "Bəli, 'One Way' xidmətimiz mövcuddur. Bakıda götürüb, Qəbələdə və ya hava limanında təhvil verə bilərsiniz." },
  { question: "Sığorta nələri qarşılayır?", answer: "Bütün avtomobillərimiz tam KASKO sığortalıdır. Qəza zamanı (sürücü sərxoş deyilsə) bütün xərclər sığorta tərəfindən qarşılanır." },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-32 bg-[#020202]">
      <div className="container mx-auto px-4 max-w-4xl">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white">Tez-tez Verilən Suallar</h2>
          <p className="text-gray-500 mt-2">Sizi maraqlandıran sual burada yoxdursa, bizə yazın.</p>
        </div>
        
        <div className="space-y-2">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-white/10">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between py-6 text-left group"
              >
                <span className={`text-lg font-medium transition-colors ${openIndex === index ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>
                  {faq.question}
                </span>
                <span className={`transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-primary' : 'text-gray-600'}`}>
                  {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                </span>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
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