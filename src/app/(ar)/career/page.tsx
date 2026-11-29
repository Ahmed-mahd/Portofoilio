import { CareerPage } from "@/components/pages/CareerPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("career", "ar");

export default function Page() {
  return <CareerPage lang="ar" />;
}
