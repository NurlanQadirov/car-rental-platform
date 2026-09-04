import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "404",
  // Tapılmayan səhifələr indekslənməməlidir.
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="h-screen w-full bg-[#020202] flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Background Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[150px] -z-0" />

      {/* Dekorativ rəqəm — səhifənin əsl başlığı aşağıdakı <h1>-dir. */}
      <div aria-hidden="true" className="text-[15rem] font-bold text-white/5 leading-none select-none">404</div>

      <div className="absolute z-10 text-center space-y-6">
        <h1 className="text-4xl font-bold text-white">Yolunuzu Azmısınız?</h1>
        <p className="text-gray-400 text-lg max-w-md mx-auto">
          Axtardığınız səhifə tapılmadı və ya yeri dəyişdirilib. Gəlin sizi əsas yola qaytaraq.
        </p>
        
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 bg-primary text-black font-bold px-8 py-4 rounded-full hover:bg-white transition-colors mt-4"
        >
          <ArrowLeft size={20} /> Əsas Səhifəyə Qayıt
        </Link>
      </div>
    </div>
  );
}