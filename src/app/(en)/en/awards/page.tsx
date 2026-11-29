import { AwardsPage } from "@/components/pages/AwardsPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("awards", "en");

export default function Page() {
  return <AwardsPage lang="en" />;
}
