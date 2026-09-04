import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { parseId } from "@/lib/params";
import { updateService } from "@/app/admin/_actions/services";
import { PageHeader } from "@/app/admin/_components/ui";
import { trAll } from "@/lib/i18n";
import ServiceForm from "../_components/ServiceForm";

export default async function EditServicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Yanlış formatlı id (məs. "abc", "1e999") Prisma-ya çatmadan 404 verir.
  const numericId = parseId(id);
  if (numericId === null) notFound();
  const service = await prisma.service.findUnique({ where: { id: numericId } });

  if (!service) notFound();

  return (
    <div>
      <PageHeader title="Xidməti Redaktə Et" subtitle={service.titleAz} />
      <ServiceForm
        action={updateService.bind(null, service.id)}
        values={{
          icon: service.icon,
          title: trAll(service, "title"),
          desc: trAll(service, "desc"),
          order: service.order,
        }}
        submitLabel="Yadda saxla"
      />
    </div>
  );
}
