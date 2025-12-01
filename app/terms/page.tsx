"use client";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function TermsPage() {
  return (
    <main className="bg-[#020202] min-h-screen">
      <Navbar />
      
      <div className="pt-40 pb-24 container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-12 border-b border-white/10 pb-8">
          İcarə Şərtləri və Qaydalar
        </h1>

        <div className="space-y-12 text-gray-300 leading-relaxed">
          
          <section>
            <h2 className="text-2xl font-bold text-white mb-4 text-primary">1. Sürücü Tələbləri</h2>
            <ul className="list-disc pl-5 space-y-2 marker:text-primary">
              <li>Sürücünün yaşı minimum 24 olmalıdır.</li>
              <li>Minimum 2 il sürücülük təcrübəsi tələb olunur.</li>
              <li>Etibarlı sürücülük vəsiqəsi və şəxsiyyət vəsiqəsi (və ya xarici pasport) təqdim edilməlidir.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 text-primary">2. Ödəniş və Depozit</h2>
            <p className="mb-4">
              Ödəniş avtomobil təhvil verilərkən nağd və ya bank kartı vasitəsilə həyata keçirilir.
            </p>
            <ul className="list-disc pl-5 space-y-2 marker:text-primary">
              <li>Premium sinif avtomobillər üçün 500₼ - 2000₼ arası depozit tələb oluna bilər.</li>
              <li>İqtisadi sinif modellər üçün depozit tələb olunmur.</li>
              <li>Avtomobil təmiz və dolu çən ilə təhvil verilir, eyni qaydada geri qaytarılmalıdır.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 text-primary">3. Sığorta (KASKO)</h2>
            <p>
              Bütün avtomobillərimiz tam KASKO və İcbari sığorta paketlərinə daxildir. Sığorta aşağıdakı hallarda keçərli deyil:
            </p>
            <ul className="list-disc pl-5 space-y-2 mt-2 marker:text-primary">
              <li>Sürücü spirtli və ya narkotik vasitə qəbul edibsə.</li>
              <li>Avtomobili müqavilədə adı olmayan şəxs idarə edibsə.</li>
              <li>Qəza yerindən polis çağırılmayıbsa (Forma 4 təqdim edilməyibsə).</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 text-primary">4. Yürüş Məhdudiyyəti</h2>
            <p>
              Gündəlik yürüş limiti 250 km-dir. Limit aşıldığı təqdirdə hər km üçün əlavə ödəniş (modelə görə 1₼ - 5₼) hesablanır. Uzunmüddətli icarələrdə (3 gün+) limit tətbiq olunmur.
            </p>
          </section>

        </div>
      </div>

      <Footer />
    </main>
  );
}