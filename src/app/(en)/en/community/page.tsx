import { CommunityPage } from "@/components/pages/CommunityPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("community", "en");

export default function Page() {
  return <CommunityPage lang="en" />;
}
