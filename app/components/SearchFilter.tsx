"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { copy, type SeoLocale } from "@/lib/seo";
import type { CategoryView } from "@/lib/queries";

interface SearchFilterProps {
  dict: {
    title: string;
    brand: string;
    all_brands: string;
    category: string;
    all_categories: string;
    budget: string;
    any_budget: string;
    btn: string;
  };
  lang?: SeoLocale;
  /** Bazadakı avtomobillərin markaları (təkrarsız). */
  brands: string[];
  /** Bazadakı kateqoriyalar — seçilmiş dildə. */
  categories: CategoryView[];
}

export default function SearchFilter({
  dict,
  lang = "az",
  brands,
  categories,
}: SearchFilterProps) {
  const router = useRouter();
  const c = copy(lang);
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (brand && brand !== dict.all_brands) params.append("brand", brand);
    if (category && category !== dict.all_categories) params.append("category", category);
    if (price && price !== dict.any_budget) params.append("price", price);

    // Dil prefiksi ilə — əks halda middleware əlavə bir yönləndirmə edir.
    router.push(`/${lang}/cars?${params.toString()}`);
  };

  return (
    <section className="relative z-30 pt-24 pb-0 bg-[#020202] px-4">
      <div className="container mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-white">{dict.title}</h2>
        </div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-[#080808] border border-white/10 rounded-3xl p-6 md:p-8 max-w-5xl mx-auto"
        >
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
            
            <div className="w-full relative group">
              <label htmlFor="filter-brand" className="text-xs text-gray-400 uppercase tracking-wider ml-4 mb-2 block font-bold">{dict.brand}</label>
              <div className="relative">
                <select
                  id="filter-brand"
                  name="brand"
                  className="w-full bg-[#111] text-white h-14 pl-6 pr-10 rounded-2xl border border-white/10 appearance-none focus:outline-none focus:border-primary transition-colors cursor-pointer hover:border-white/30"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                >
                  <option value="">{dict.all_brands}</option>
                  {brands.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <ChevronDown aria-hidden="true" className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={20} />
              </div>
            </div>

            <div className="w-full relative group">
              <label htmlFor="filter-category" className="text-xs text-gray-400 uppercase tracking-wider ml-4 mb-2 block font-bold">{dict.category}</label>
              <div className="relative">
                <select
                  id="filter-category"
                  name="category"
                  className="w-full bg-[#111] text-white h-14 pl-6 pr-10 rounded-2xl border border-white/10 appearance-none focus:outline-none focus:border-primary transition-colors cursor-pointer hover:border-white/30"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="">{dict.all_categories}</option>
                  {categories.map((item) => (
                    <option key={item.id} value={String(item.id)}>
                      {item.name}
                    </option>
                  ))}
                </select>
                <ChevronDown aria-hidden="true" className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={20} />
              </div>
            </div>

            <div className="w-full relative group">
              <label htmlFor="filter-price" className="text-xs text-gray-400 uppercase tracking-wider ml-4 mb-2 block font-bold">{dict.budget}</label>
              <div className="relative">
                <select
                  id="filter-price"
                  name="price"
                  className="w-full bg-[#111] text-white h-14 pl-6 pr-10 rounded-2xl border border-white/10 appearance-none focus:outline-none focus:border-primary transition-colors cursor-pointer hover:border-white/30"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                >
                  <option value="">{dict.any_budget}</option>
                  <option value="low">200₼ - 500₼</option>
                  <option value="medium">500₼ - 1000₼</option>
                  <option value="high">1000₼ +</option>
                </select>
                <ChevronDown aria-hidden="true" className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={20} />
              </div>
            </div>

            <div className="w-full md:w-auto mt-6 md:mt-0">
               <button
                 type="button"
                 onClick={handleSearch}
                 aria-label={c.aria.searchSubmit}
                 className="w-full md:w-auto h-14 px-10 bg-white text-black font-bold rounded-2xl hover:bg-primary transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:-translate-y-1"
               >
                 <Search size={20} aria-hidden="true" />
                 <span className="relative top-0.5">{dict.btn}</span>
               </button>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}