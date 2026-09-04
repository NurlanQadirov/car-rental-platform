"use client";
import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import Link from "next/link";
import CarGrid from "@/app/components/CarGrid";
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
     * `category` parametri həm ID (SearchFilter yeni formatı), həm slug, həm də ad
     * ola bilər — köhnə linklər / xarici keçidlər sınmasın deyə.
     */
    if (categoryParam) {
      const asId = Number(categoryParam);
      const needle = categoryParam.toLowerCase();
      result =
        Number.isFinite(asId) && String(asId) === categoryParam
          ? result.filter((car) => car.categoryId === asId)
          : result.filter(
              (car) =>
                car.categorySlug === needle ||
                car.category.toLowerCase().includes(needle)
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
        <CarGrid cars={filteredCars} lang={lang} dict={dict} />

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
