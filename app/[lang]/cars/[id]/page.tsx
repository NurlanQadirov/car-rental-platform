import { getDictionary } from "@/get-dictionary";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import CarDetailsClient from "@/app/components/CarDetailsClient";
import { cars } from "@/app/data"; 

interface PageProps {
  params: Promise<{
    lang: "az" | "en" | "ru";
    id: string;
  }>;
}

export default async function CarDetailsPage({ params }: PageProps) {
  const { lang, id } = await params;
  const dict = await getDictionary(lang);
  
 
  const car = cars.find((c) => c.id === Number(id));

  return (
    <main className="bg-[#020202] min-h-screen">
      <Navbar dict={dict.navbar} lang={lang} />
      <CarDetailsClient car={car} dict={dict.car_details} lang={lang} />
      <Footer dict={dict.footer} />
    </main>
  );
}