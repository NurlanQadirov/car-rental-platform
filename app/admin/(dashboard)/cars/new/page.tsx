import { createCar } from "@/app/admin/_actions/cars";
import { PageHeader } from "@/app/admin/_components/ui";
import CarForm from "../_components/CarForm";
import MissingSetup from "../_components/MissingSetup";
import { getCarFormOptions } from "../_components/options";

export default async function NewCarPage() {
  const { categories, brandSuggestions } = await getCarFormOptions();

  return (
    <div>
      <PageHeader title="Yeni Avtomobil" subtitle="Avtomobil məlumatlarını daxil edin" />

      {categories.length === 0 ? (
        <MissingSetup />
      ) : (
        <CarForm
          action={createCar}
          brandSuggestions={brandSuggestions}
          categories={categories}
          submitLabel="Yadda saxla"
        />
      )}
    </div>
  );
}
