import { createFaq } from "@/app/admin/_actions/faqs";
import { PageHeader } from "@/app/admin/_components/ui";
import FaqForm from "../_components/FaqForm";

export default function NewFaqPage() {
  return (
    <div>
      <PageHeader title="Yeni Sual" subtitle="Sual və cavabı 3 dildə doldurun" />
      <FaqForm action={createFaq} submitLabel="Yadda saxla" />
    </div>
  );
}
