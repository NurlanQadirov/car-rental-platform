import { getDictionary } from "@/get-dictionary";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";


interface TermsDict {
  title: string;
  sec1_title: string;
  sec1_li1: string;
  sec1_li2: string;
  sec1_li3: string;
  sec2_title: string;
  sec2_desc: string;
  sec2_li1: string;
  sec2_li2: string;
  sec2_li3: string;
  sec3_title: string;
  sec3_desc: string;
  sec3_li1: string;
  sec3_li2: string;
  sec3_li3: string;
  sec4_title: string;
  sec4_desc: string;
}

interface TermsPageProps {
  params: Promise<{
    lang: "az" | "en" | "ru";
  }>;
}

export default async function TermsPage({ params }: TermsPageProps) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  

  const terms = dict.terms_page as TermsDict;

  return (
    <main className="bg-[#020202] min-h-screen">
      
      <Navbar dict={dict.navbar} lang={lang} />
      
      <div className="pt-40 pb-24 container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-12 border-b border-white/10 pb-8">
          {terms.title}
        </h1>

        <div className="space-y-12 text-gray-300 leading-relaxed">
          
          <section>
            <h2 className="text-2xl font-bold text-white mb-4 text-primary">{terms.sec1_title}</h2>
            <ul className="list-disc pl-5 space-y-2 marker:text-primary">
              <li>{terms.sec1_li1}</li>
              <li>{terms.sec1_li2}</li>
              <li>{terms.sec1_li3}</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 text-primary">{terms.sec2_title}</h2>
            <p className="mb-4">{terms.sec2_desc}</p>
            <ul className="list-disc pl-5 space-y-2 marker:text-primary">
              <li>{terms.sec2_li1}</li>
              <li>{terms.sec2_li2}</li>
              <li>{terms.sec2_li3}</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 text-primary">{terms.sec3_title}</h2>
            <p className="mb-4">{terms.sec3_desc}</p>
            <ul className="list-disc pl-5 space-y-2 mt-2 marker:text-primary">
              <li>{terms.sec3_li1}</li>
              <li>{terms.sec3_li2}</li>
              <li>{terms.sec3_li3}</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 text-primary">{terms.sec4_title}</h2>
            <p>{terms.sec4_desc}</p>
          </section>

        </div>
      </div>

    
      <Footer dict={dict.footer} />
    </main>
  );
}