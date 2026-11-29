import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "الصفحة غير موجودة | Page not found",
};

// One page for both languages: an unknown address has no language of its own.
export default function GlobalNotFound() {
  return (
    <html lang="ar" dir="rtl" className={fontVariables}>
      <body>
        <main className="not-found wrap">
          <h1>الصفحة غير موجودة</h1>
          <p>ربما تغيّر العنوان.</p>
          {/* Plain links: the destination belongs to a different root layout. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a className="button" href="/">
            العودة إلى الصفحة الرئيسية
          </a>
          <div lang="en" dir="ltr">
            <h2>Page not found</h2>
            <p>The address may have changed.</p>
            <a className="button" href="/en">
              Go to the home page
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
