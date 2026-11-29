import Link from "next/link";
import type { ReactNode } from "react";
import { PAGE_KEYS, pathFor } from "@/content/routes";
import { profile } from "@/content/profile";
import { navLabels, ui } from "@/content/site";
import type { Lang } from "@/content/types";
import { Header } from "./Header";

export function SiteShell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">
        {ui.skipToContent[lang]}
      </a>
      <Header lang={lang} />
      <main id="main">{children}</main>
      <footer className="site-footer">
        <div className="wrap">
          <p className="footer-name">{profile.name[lang]}</p>
          <p>{profile.headline[lang]}</p>
          <nav aria-label={ui.footerNav[lang]}>
            <ul>
              {PAGE_KEYS.map((page) => (
                <li key={page}>
                  <Link href={pathFor(page, lang)}>{navLabels[page][lang]}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="footer-rights">
            © {new Date().getFullYear()} {profile.name[lang]}. {ui.rights[lang]}
          </p>
        </div>
      </footer>
    </>
  );
}
