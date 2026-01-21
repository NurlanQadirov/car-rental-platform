import { getDictionary } from "@/get-dictionary";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import AboutClient from "@/app/components/AboutClient";

interface PageProps {
  params: Promise<{ lang: "az" | "en" | "ru" }>;
}

export default async function AboutPage({ params }: PageProps) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <main className="bg-[#020202] min-h-screen">
      <Navbar dict={dict.navbar} lang={lang} />
      <AboutClient dict={dict.about_page} />
      <Footer dict={dict.footer} />
    </main>
  );
}