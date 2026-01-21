import { getDictionary } from "@/get-dictionary";
import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import HowItWorks from "@/app/components/HowItWorks";
import SearchFilter from "@/app/components/SearchFilter";
import PopularCars from "@/app/components/PopularCars";
import VideoBanner from "@/app/components/VideoBanner";
import Features from "@/app/components/Features";
import BlogPreview from "@/app/components/BlogPreview";
import Faq from "@/app/components/Faq";
import Footer from "@/app/components/Footer";

interface HomeProps {
  params: Promise<{
    lang: "az" | "en" | "ru";
  }>;
}

export default async function Home({ params }: HomeProps) {

  const { lang } = await params;
  

  const dict = await getDictionary(lang);

  return (
    <main className="bg-[#020202] min-h-screen flex flex-col">   
      <Navbar dict={dict.navbar} lang={lang} />
      <Hero dict={dict.hero} lang={lang} />
      <HowItWorks dict={dict.how_it_works} />
      <SearchFilter dict={dict.search} />
      <PopularCars dict={dict.popular_cars} lang={lang} />
      <VideoBanner dict={dict.video_banner} />    
      <Features dict={dict.features} />
      <BlogPreview dict={dict.blog} lang={lang} />
      <Faq dict={dict.faq} />
      <Footer dict={dict.footer} />
    </main>
  );
}