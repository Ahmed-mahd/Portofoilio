import { InternationalPage } from "@/components/pages/InternationalPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("international", "en");

export default function Page() {
  return <InternationalPage lang="en" />;
}
