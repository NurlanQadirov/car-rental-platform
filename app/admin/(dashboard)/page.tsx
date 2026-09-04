import Link from "next/link";
import { Car, HelpCircle, Newspaper, Sparkles, Tags, Wallet } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/app/admin/_components/ui";

export default async function AdminDashboardPage() {
  const [carsCount, categoriesCount, blogsCount, servicesCount, faqsCount, prices] =
    await Promise.all([
      prisma.car.count(),
      prisma.category.count(),
      prisma.blog.count(),
      prisma.service.count(),
      prisma.faq.count(),
      prisma.car.findMany({ select: { pricePerDay: true } }),
    ]);

  const averagePrice = prices.length
    ? Math.round(prices.reduce((sum, car) => sum + car.pricePerDay, 0) / prices.length)
    : 0;

  const stats = [
    { label: "Avtomobillər", value: carsCount, icon: Car, href: "/admin/cars" },
    { label: "Kateqoriyalar", value: categoriesCount, icon: Tags, href: "/admin/categories" },
    { label: "Bloq yazıları", value: blogsCount, icon: Newspaper, href: "/admin/blogs" },
    { label: "Xidmətlər", value: servicesCount, icon: Sparkles, href: "/admin/services" },
    { label: "Suallar (FAQ)", value: faqsCount, icon: HelpCircle, href: "/admin/faqs" },
    { label: "Orta qiymət (₼/gün)", value: averagePrice, icon: Wallet, href: "/admin/cars" },
  ];

  return (
    <div>
      <PageHeader title="Dashboard" subtitle="Sistemin ümumi vəziyyətinə baxış" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map(({ label, value, icon: Icon, href }) => (
          <Link
            key={label}
            href={href}
            className="bg-[#121212] border border-white/10 rounded-2xl p-6 flex items-start justify-between hover:border-[#D4AF37]/30 transition-colors"
          >
            <div>
              <p className="text-gray-500 text-xs uppercase tracking-wider mb-2">{label}</p>
              <p className="text-3xl font-bold text-white">{value}</p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center">
              <Icon className="text-[#D4AF37]" size={20} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
