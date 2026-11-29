import type { ReactNode } from "react";
import { SiteShell } from "@/components/SiteShell";
import { fontVariables } from "@/lib/fonts";
import "../globals.css";

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={fontVariables} data-scroll-behavior="smooth">
      <body>
        <SiteShell lang="en">{children}</SiteShell>
      </body>
    </html>
  );
}
