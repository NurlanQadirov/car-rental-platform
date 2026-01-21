"use client";
import { Star, Quote } from "lucide-react";

interface TestimonialsProps {
  dict: {
    subtitle: string;
    title_part1: string;
    title_part2: string;
    items: {
      name: string;
      role: string;
      text: string;
    }[];
  };
}

export default function Testimonials({ dict }: TestimonialsProps) {
 
  if (!dict || !dict.items) return null;

  return (
    <section className="py-32 bg-[#020202] overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-4 mb-16 text-center">
        <span className="text-primary text-sm font-medium tracking-[0.3em] uppercase">
          {dict.subtitle}
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-white mt-3">
          {dict.title_part1} <span className="text-gray-600">{dict.title_part2}</span>
        </h2>
      </div>

      {/* Slider Container */}
      <div className="relative w-full overflow-hidden mask-image-linear-gradient">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#020202] via-[#020202]/80 to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#020202] via-[#020202]/80 to-transparent z-20 pointer-events-none" />

        <div className="flex w-max animate-scroll">
          {[...dict.items, ...dict.items, ...dict.items].map((review, i) => (
            <div
              key={i}
              className="w-[350px] md:w-[400px] p-8 mx-4 rounded-3xl bg-[#080808] border border-white/5 relative group hover:border-primary/30 transition-colors"
            >
              <Quote className="text-primary/20 absolute top-6 right-6" size={48} />
              
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={14} className="fill-primary text-primary" />
                ))}
              </div>
              
              <p className="text-gray-300 mb-8 text-lg leading-relaxed font-light min-h-[80px]">
                &quot;{review.text}&quot;
              </p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-700 to-black flex items-center justify-center font-bold text-white border border-white/10">
                  {review.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-white">{review.name}</h4>
                  <span className="text-xs text-gray-500 uppercase tracking-wider">
                    {review.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}