import type { Lang } from "./types";

export const PAGE_KEYS = ["home", "career", "international", "research", "teaching", "awards", "community", "consultation"] as const;

export type PageKey = (typeof PAGE_KEYS)[number];

export function pathFor(page: PageKey, lang: Lang): string {
  const slug = page === "home" ? "" : `/${page}`;
  if (lang === "ar") return slug || "/";
  return `/en${slug}`;
}

/** The page an address belongs to. Unknown addresses count as the home page. */
export function pageFromPath(pathname: string): PageKey {
  const slug = pathname
    .replace(/\.html$/, "")
    .replace(/^\/en(?=\/|$)/, "")
    .replace(/^\/+|\/+$/g, "");
  return PAGE_KEYS.find((key) => key === slug) ?? "home";
}
