import type { ReactNode } from "react";
import { SiteShell } from "@/components/SiteShell";
import { fontVariables } from "@/lib/fonts";
import "../globals.css";

export default function ArabicLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={fontVariables} data-scroll-behavior="smooth">
      <body>
        <SiteShell lang="ar">{children}</SiteShell>
      </body>
    </html>
  );
}
