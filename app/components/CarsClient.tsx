"use client";
import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { Gauge, Zap, Armchair, ArrowRight, Search } from "lucide-react";
import Image from "next/image";
import { copy, type SeoLocale } from "@/lib/seo";
import type { CarView, CategoryView } from "@/lib/queries";

interface CarsClientProps {
  dict: {
    title: string;
    desc: string;
    all: string;
    per_day: string;
    rent_btn: string;
    not_found: string;
    reset_btn: string;
  };
  lang: SeoLocale;
  /** Bazadan gələn bütün avtomobillər. */
  cars: CarView[];
  /** Bazadan gələn kateqoriyalar — filtr düymələri buradan qurulur. */
  categories: CategoryView[];
}

/** "low" | "medium" | "high" büdcə aralıqları (SearchFilter ilə eynidir). */
function matchesPrice(price: number, range: string): boolean {
  if (range === "low") return price >= 200 && price <= 500;
  if (range === "medium") return price > 500 && price <= 1000;
  if (range === "high") return price > 1000;
  return true;
}

function CarsList({ dict, lang, cars, categories }: CarsClientProps) {
  const searchParams = useSearchParams();
  const c = copy(lang);

  /** `null` = "Hamısı". Düymələr kateqoriya ID-si ilə işləyir (ad tərcümə olunur). */
  const [activeCategory, setActiveCategory] = useState<number | null>(null);

  const brandParam = searchParams.get("brand");
  const categoryParam = searchParams.get("category");
  const priceParam = searchParams.get("price");

  const filteredCars = useMemo(() => {
    let result = cars;

    if (brandParam) {
      const needle = brandParam.toLowerCase();
      result = result.filter(
        (car) =>
          car.brand.toLowerCase().includes(needle) ||
          car.model.toLowerCase().includes(needle)
      );
    }

    /*
     * `category` parametri həm ID (SearchFilter yeni formatı), həm də ad ola bilər
     * (köhnə linklər / xarici saytlardan gələn keçidlər sınmasın deyə).
     */
    if (categoryParam) {
      const asId = Number(categoryParam);
      result = Number.isFinite(asId) && String(asId) === categoryParam
        ? result.filter((car) => car.categoryId === asId)
        : result.filter((car) =>
            car.category.toLowerCase().includes(categoryParam.toLowerCase())
          );
    }

    if (priceParam) {
      result = result.filter((car) => matchesPrice(car.price, priceParam));
    }

    if (activeCategory !== null) {
      result = result.filter((car) => car.categoryId === activeCategory);
    }

    return result;
  }, [cars, brandParam, categoryParam, priceParam, activeCategory]);

  const buttonClass = (isActive: boolean) =>
    `text-xs md:text-sm font-bold uppercase tracking-wider px-6 py-3 rounded-full transition-all duration-300 border ${
      isActive
        ? "bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.3)] scale-105"
        : "text-gray-500 bg-white/5 border-white/5 hover:border-white/20 hover:text-white"
    }`;

  return (
    <>
      <div className="pt-32 pb-12 container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">{dict.title}</h1>
        <p className="text-gray-400 max-w-xl mx-auto">{dict.desc}</p>

        {/* Kateqoriya Düymələri — bazadakı kateqoriyalardan qurulur */}
        <div
          className="mt-12 flex flex-wrap justify-center gap-4 border-b border-white/10 pb-8"
          role="group"
          aria-label={dict.title}
        >
          <button
            type="button"
            onClick={() => setActiveCategory(null)}
            aria-pressed={activeCategory === null}
            aria-label={c.aria.filterBy(dict.all)}
            className={buttonClass(activeCategory === null)}
          >
            {dict.all}
          </button>

          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              aria-pressed={activeCategory === category.id}
              aria-label={c.aria.filterBy(category.name)}
              className={buttonClass(activeCategory === category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Avtomobillər Grid */}
      <section className="container mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredCars.map((car, index) => (
            <motion.div
              key={car.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group h-full"
            >
              <Link href={`/${lang}/cars/${car.id}`} aria-label={c.aria.carLink(car.model)} className="block h-full">

                <div className="relative h-full bg-[#0E0E0E] rounded-2xl overflow-hidden transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.7)] border border-white/5 group-hover:border-primary/30 flex flex-col">

                  {/* Şəkil Hissəsi */}
                  <div className="relative h-[220px] w-full bg-gradient-to-b from-[#151515] to-[#0E0E0E] flex items-center justify-center overflow-hidden">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-primary/20 blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-full" />

                    <Image
                      src={car.image}
                      alt={c.carImageAlt(car.model, car.category)}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-contain p-4 transition-transform duration-700 ease-out group-hover:scale-110 z-10"
                      priority={index < 4}
                    />

                    <div className="absolute top-4 right-4 z-20 bg-black/40 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-lg">
                      <span className="text-white font-bold text-sm">{car.price}₼</span>
                      <span className="text-[10px] text-gray-400 font-light">/{dict.per_day}</span>
                    </div>
                  </div>

                  {/* Məlumat Hissəsi */}
                  <div className="p-6 mt-auto">
                    <div className="mb-6">
                      <span className="text-[10px] font-bold text-primary uppercase tracking-wider mb-1 block">
                        {car.brand}
                      </span>
                      <h2 className="text-xl font-bold text-white group-hover:text-primary transition-colors duration-300 truncate">
                        {car.model}
                      </h2>

                      <p className="text-xs text-gray-500 mt-2 line-clamp-2">
                         {car.description}
                      </p>
                    </div>

                    {/* Parametrlər */}
                    <div className="flex items-center justify-between border-t border-white/5 pt-4 mb-6">
                      <div className="flex items-center gap-2">
                        <Gauge size={16} aria-hidden="true" className="text-gray-500" />
                        <span className="text-xs text-gray-300 font-medium">{car.specs.speed}</span>
                      </div>
                      <div className="w-[1px] h-4 bg-white/10" />
                      <div className="flex items-center gap-2">
                        <Zap size={16} aria-hidden="true" className="text-gray-500" />

                        <span className="text-xs text-gray-300 font-medium">{car.specs.power}</span>
                      </div>
                      <div className="w-[1px] h-4 bg-white/10" />
                      <div className="flex items-center gap-2">
                        <Armchair size={16} aria-hidden="true" className="text-gray-500" />

                        <span className="text-xs text-gray-300 font-medium">{car.specs.seats}</span>
                      </div>
                    </div>

                    {/* Düymə — kart özü <a> olduğu üçün <button> yerinə <span> */}
                    <span className="w-full py-3.5 rounded-xl bg-white/5 border border-white/5 text-white text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 group-hover:bg-primary/10 group-hover:border-primary/50 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                      {dict.rent_btn} <ArrowRight size={16} aria-hidden="true" className="text-primary group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {filteredCars.length === 0 && (
          <div className="py-20 text-center text-gray-500 flex flex-col items-center">
            <Search size={48} aria-hidden="true" className="mb-4 opacity-20" />
            <p className="text-xl font-medium">{dict.not_found}</p>
            {/* Filtri təmizləmək = parametrsiz kataloq ünvanı (naviqasiya, JS yönləndirməsi yox) */}
            <Link
              href={`/${lang}/cars`}
              onClick={() => setActiveCategory(null)}
              className="mt-4 text-primary hover:underline text-sm"
            >
              {dict.reset_btn}
            </Link>
          </div>
        )}
      </section>
    </>
  );
}

export default function CarsClient(props: CarsClientProps) {
  return (
    <Suspense fallback={<div className="pt-40 text-center text-white min-h-screen flex items-center justify-center">Loading...</div>}>
      <CarsList {...props} />
    </Suspense>
  );
}
