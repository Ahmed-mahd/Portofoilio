import { ResearchPage } from "@/components/pages/ResearchPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("research", "ar");

export default function Page() {
  return <ResearchPage lang="ar" />;
}
