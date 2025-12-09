import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Brands from "./components/Brands"; 
import HowItWorks from "./components/HowItWorks";
import PopularCars from "./components/PopularCars";
import VideoBanner from "./components/VideoBanner"; 
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import SearchFilter from "./components/SearchFilter";
import BlogPreview from "./components/BlogPreview";

export default function Home() {
  return (
    <main className="bg-[#020202] min-h-screen flex flex-col">
      <Navbar />
      
      <Hero />
     
      <Brands />         
      
      <HowItWorks />
       <SearchFilter />
      <PopularCars />
      
      <VideoBanner />    

      <Features />
      <Testimonials />
      <BlogPreview />
      <Faq />
      <Footer />
    </main>
  );
}