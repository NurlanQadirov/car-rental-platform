import { getDictionary } from "@/get-dictionary";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import CarsClient from "@/app/components/CarsClient";

interface PageProps {
  params: Promise<{ lang: "az" | "en" | "ru" }>;
}

export default async function CarsPage({ params }: PageProps) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <main className="bg-[#020202] min-h-screen">
      <Navbar dict={dict.navbar} lang={lang} />
      <CarsClient dict={dict.cars_page} lang={lang} />
      <Footer dict={dict.footer} />
    </main>
  );
}