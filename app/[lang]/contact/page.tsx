import { getDictionary } from "@/get-dictionary";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import ContactClient from "@/app/components/ContactClient";

interface PageProps {
  params: Promise<{ lang: "az" | "en" | "ru" }>;
}

export default async function ContactPage({ params }: PageProps) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <main className="bg-[#020202] min-h-screen">
      <Navbar dict={dict.navbar} lang={lang} />
      <ContactClient dict={dict.contact_page} />
      <Footer dict={dict.footer} />
    </main>
  );
}