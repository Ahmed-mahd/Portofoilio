import Link from "next/link";
import type { ReactNode } from "react";
import { PAGE_KEYS, pathFor } from "@/content/routes";
import { profile } from "@/content/profile";
import { contactDetails, developerCredit as credit, navLabels, phoneHref, ui } from "@/content/site";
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
          <p className="footer-contact">
            <a href={phoneHref} dir="ltr">
              {contactDetails.phone}
            </a>
            <a href={`mailto:${contactDetails.email}`} dir="ltr">
              {contactDetails.email}
            </a>
            <span>{contactDetails.address[lang]}</span>
          </p>
          <nav aria-label={ui.footerNav[lang]}>
            <ul>
              {PAGE_KEYS.map((page) => (
                <li key={page}>
                  <Link href={pathFor(page, lang)}>{navLabels[page][lang]}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="footer-bottom">
            <p>
              © {new Date().getFullYear()} {profile.name[lang]}. {ui.rights[lang]}
            </p>
            <p className="dev-credit">
              {credit.designedBy[lang]} <strong>{credit.name[lang]}</strong>
              <span className="dev-role">{credit.role[lang]}</span>
              <a href={credit.linkedin} target="_blank" rel="noopener noreferrer" aria-label={credit.linkedinLabel[lang]}>
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a href={`mailto:${credit.email}`} aria-label={credit.emailLabel[lang]}>
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-10 6L2 7" />
                </svg>
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
