import { createService } from "@/app/admin/_actions/services";
import { PageHeader } from "@/app/admin/_components/ui";
import ServiceForm from "../_components/ServiceForm";

export default function NewServicePage() {
  return (
    <div>
      <PageHeader title="Yeni Xidmət" subtitle="Başlıq və təsviri 3 dildə doldurun" />
      <ServiceForm action={createService} submitLabel="Yadda saxla" />
    </div>
  );
}
