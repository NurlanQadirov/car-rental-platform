import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Brands from "./components/Brands"; // <--- YENİ (Hero-dan sonra)
import HowItWorks from "./components/HowItWorks";
import PopularCars from "./components/PopularCars";
import VideoBanner from "./components/VideoBanner"; // <--- YENİ (Kataloqdan sonra)
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import SearchFilter from "./components/SearchFilter";
import BlogPreview from "./components/BlogPreview"; // <--- 2. İMPORT

export default function Home() {
  return (
    <main className="bg-[#020202] min-h-screen flex flex-col">
      <Navbar />
      
      <Hero />
     
      <Brands />          {/* 1. BRENDLƏR ZOLAĞI */}
      
      <HowItWorks />
       <SearchFilter />
      <PopularCars />
      
      <VideoBanner />     {/* 2. PARALLAX VİDEO BANNER */}
      
      <Features />
      <Testimonials />
      <BlogPreview />
      <Faq />
      <Footer />
    </main>
  );
}