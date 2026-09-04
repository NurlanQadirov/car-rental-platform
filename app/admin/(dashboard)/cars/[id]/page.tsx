import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { parseId } from "@/lib/params";
import { updateCar } from "@/app/admin/_actions/cars";
import { PageHeader } from "@/app/admin/_components/ui";
import { trAll } from "@/lib/i18n";
import CarForm from "../_components/CarForm";
import { getCarFormOptions } from "../_components/options";

export default async function EditCarPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Yanlış formatlı id (məs. "abc", "1e999") Prisma-ya çatmadan 404 verir.
  const numericId = parseId(id);
  if (numericId === null) notFound();

  const [car, options] = await Promise.all([
    prisma.car.findUnique({ where: { id: numericId } }),
    getCarFormOptions(),
  ]);

  if (!car) notFound();

  return (
    <div>
      <PageHeader title="Avtomobili Redaktə Et" subtitle={car.modelAz} />
      <CarForm
        action={updateCar.bind(null, car.id)}
        brandSuggestions={options.brandSuggestions}
        categories={options.categories}
        values={{
          ...car,
          model: trAll(car, "model"),
          desc: trAll(car, "desc"),
          slug: trAll(car, "slug"),
        }}
        submitLabel="Yadda saxla"
      />
    </div>
  );
}
