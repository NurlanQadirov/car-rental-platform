import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { parseId } from "@/lib/params";
import { updateFaq } from "@/app/admin/_actions/faqs";
import { PageHeader } from "@/app/admin/_components/ui";
import { trAll } from "@/lib/i18n";
import FaqForm from "../_components/FaqForm";

export default async function EditFaqPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Yanlış formatlı id (məs. "abc", "1e999") Prisma-ya çatmadan 404 verir.
  const numericId = parseId(id);
  if (numericId === null) notFound();
  const faq = await prisma.faq.findUnique({ where: { id: numericId } });

  if (!faq) notFound();

  return (
    <div>
      <PageHeader title="Sualı Redaktə Et" subtitle={faq.questionAz} />
      <FaqForm
        action={updateFaq.bind(null, faq.id)}
        values={{
          question: trAll(faq, "question"),
          answer: trAll(faq, "answer"),
          order: faq.order,
        }}
        submitLabel="Yadda saxla"
      />
    </div>
  );
}
