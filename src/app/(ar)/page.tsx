import { HomePage } from "@/components/pages/HomePage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("home", "ar");

export default function Page() {
  return <HomePage lang="ar" />;
}
