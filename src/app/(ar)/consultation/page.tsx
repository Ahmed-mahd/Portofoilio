import { ConsultationPage } from "@/components/pages/ConsultationPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("consultation", "ar");

export default function Page() {
  return <ConsultationPage lang="ar" />;
}
