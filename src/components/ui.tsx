import Link from "next/link";
import type { ReactNode } from "react";
import { pathFor } from "@/content/routes";
import { ui } from "@/content/site";
import type { Entry, Lang } from "@/content/types";

/** English text that keeps its own direction inside Arabic pages. */
export function En({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={className ? `en ${className}` : "en"} lang="en" dir="ltr">
      {children}
    </span>
  );
}

/** "2009–" means still ongoing. Other values are years or year ranges, always read left to right. */
export function Period({ value, lang }: { value: string; lang: Lang }) {
  if (value.endsWith("–")) {
    const year = value.slice(0, -1);
    return <>{lang === "ar" ? `منذ ${year}` : `Since ${year}`}</>;
  }
  return <span dir="ltr">{value}</span>;
}

export function PageHeader({ title, intro, children }: { title: string; intro?: string; children?: ReactNode }) {
  return (
    <div className="page-header">
      <div className="wrap">
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
        {children}
      </div>
    </div>
  );
}

export function Section({ id, title, count, children }: { id?: string; title: string; count?: number; children: ReactNode }) {
  return (
    <section className="section" id={id}>
      <div className="wrap">
        <h2>
          {title}
          {count !== undefined && <span className="count">{count}</span>}
        </h2>
        {children}
      </div>
    </section>
  );
}

export function JumpMenu({ label, items }: { label: string; items: { id: string; title: string }[] }) {
  return (
    <nav className="jump-menu" aria-label={label}>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`}>{item.title}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** `level` is the heading level of each entry title: 3 normally, 4 when the list sits under a sub-heading. */
export function EntryList({ entries, lang, level = 3 }: { entries: Entry[]; lang: Lang; level?: 3 | 4 }) {
  const Title = `h${level}` as const;
  return (
    <ul className="entries">
      {entries.map((entry) => (
        <li key={`${entry.period ?? ""}${entry.title.en}`}>
          <p className="entry-period">{entry.period && <Period value={entry.period} lang={lang} />}</p>
          <div>
            <Title>{entry.title[lang]}</Title>
            {entry.place && <p>{entry.place[lang]}</p>}
            {entry.note && <p className="entry-note">{entry.note[lang]}</p>}
            {entry.points && (
              <ul className="entry-points">
                {entry.points.map((point) => (
                  <li key={point.en}>{point[lang]}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function BookButton({ lang }: { lang: Lang }) {
  return (
    <Link className="button button-book" href={pathFor("consultation", lang)}>
      {ui.bookOnline[lang]}
    </Link>
  );
}
