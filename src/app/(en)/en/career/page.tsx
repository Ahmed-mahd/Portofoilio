import { CareerPage } from "@/components/pages/CareerPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("career", "en");

export default function Page() {
  return <CareerPage lang="en" />;
}
