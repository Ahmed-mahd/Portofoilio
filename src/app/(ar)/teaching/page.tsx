import { TeachingPage } from "@/components/pages/TeachingPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("teaching", "ar");

export default function Page() {
  return <TeachingPage lang="ar" />;
}
