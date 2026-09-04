import { updateCompanyInfo } from "@/app/admin/_actions/company";
import { PageHeader } from "@/app/admin/_components/ui";
import { prisma } from "@/lib/prisma";
import { trAll } from "@/lib/i18n";
import CompanyForm from "./_components/CompanyForm";

export default async function CompanyPage() {
  const info = await prisma.companyInfo.findUnique({ where: { id: 1 } });

  return (
    <div>
      <PageHeader
        title="Şirkət məlumatları"
        subtitle="Bu məlumatlar saytın 'Haqqımızda', 'Əlaqə' və altbilgi bölmələrində istifadə olunur."
      />

      <CompanyForm
        action={updateCompanyInfo}
        values={{
          yearsExperience: info?.yearsExperience ?? 0,
          happyClients: info?.happyClients ?? 0,
          totalCars: info?.totalCars ?? 0,
          whatsapp: info?.whatsapp ?? "",
          phone: info?.phone ?? "",
          email: info?.email ?? "",
          address: trAll(info, "address"),
          mapLink: info?.mapLink ?? "",
          facebook: info?.facebook ?? "",
          instagram: info?.instagram ?? "",
          linkedin: info?.linkedin ?? "",
          tiktok: info?.tiktok ?? "",
          youtube: info?.youtube ?? "",
        }}
      />
    </div>
  );
}
