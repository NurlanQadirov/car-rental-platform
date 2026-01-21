import { getDictionary } from "@/get-dictionary";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Features from "@/app/components/Features";

interface PageProps {
  params: Promise<{ lang: "az" | "en" | "ru" }>;
}

export default async function ServicesPage({ params }: PageProps) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <main className="bg-[#020202] min-h-screen">
      <Navbar dict={dict.navbar} lang={lang} />
      <div className="pt-20">
         <Features dict={dict.features} />
      </div>
      <Footer dict={dict.footer} />
    </main>
  );
}