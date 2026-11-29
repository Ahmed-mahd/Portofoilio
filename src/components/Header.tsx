"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { PAGE_KEYS, pageFromPath, pathFor } from "@/content/routes";
import { profile } from "@/content/profile";
import { navLabels, ui } from "@/content/site";
import type { Lang } from "@/content/types";

export function Header({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const current = pageFromPath(pathname);
  const other: Lang = lang === "ar" ? "en" : "ar";

  const links = (onClick?: (event: MouseEvent<HTMLAnchorElement>) => void) =>
    PAGE_KEYS.map((page) => (
      <li key={page} className={page === "consultation" ? "nav-book" : undefined}>
        <Link href={pathFor(page, lang)} aria-current={page === current ? "page" : undefined} onClick={onClick}>
          {navLabels[page][lang]}
        </Link>
      </li>
    ));

  const closeMenu = (event: MouseEvent<HTMLAnchorElement>) => event.currentTarget.closest("details")?.removeAttribute("open");

  return (
    <header className="site-header">
      <div className="wrap header-top">
        <Link href={pathFor("home", lang)} className="brand">
          {profile.name[lang]}
        </Link>
        <div className="header-actions">
          {/* A full page load: each language has its own document direction. */}
          <a className="lang-toggle" href={pathFor(current, other)} lang={other} hrefLang={other}>
            {ui.switchLanguage[lang]}
          </a>
          {/* <details> keeps the phone menu working without JavaScript. The key closes it after navigating. */}
          <details className="menu" key={pathname}>
            <summary>{ui.menu[lang]}</summary>
            <nav aria-label={ui.mainNav[lang]}>
              <ul>{links(closeMenu)}</ul>
            </nav>
          </details>
        </div>
      </div>
      <nav className="main-nav" aria-label={ui.mainNav[lang]}>
        <ul className="wrap">{links()}</ul>
      </nav>
      {/* Phones only: booking stays within thumb reach. */}
      {current !== "consultation" && (
        <Link className="button button-book book-bar" href={pathFor("consultation", lang)}>
          {ui.bookOnline[lang]}
        </Link>
      )}
    </header>
  );
}
