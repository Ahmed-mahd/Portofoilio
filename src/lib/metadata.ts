import type { Metadata } from "next";
import { pageSummaries, profile } from "@/content/profile";
import { PAGE_KEYS, pathFor, type PageKey } from "@/content/routes";
import { consultationText, navLabels } from "@/content/site";
import type { Lang } from "@/content/types";

// Vercel provides the production domain at build time; locally the site runs on localhost.
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const allPaths = PAGE_KEYS.flatMap((page) => [pathFor(page, "ar"), pathFor(page, "en")]);

export function pageMetadata(page: PageKey, lang: Lang): Metadata {
  const name = profile.name[lang];
  const title = page === "home" ? `${name} | ${profile.headline[lang]}` : `${navLabels[page][lang]} | ${name}`;
  const description =
    page === "home" ? profile.headline[lang] : page === "consultation" ? consultationText.title[lang] : pageSummaries[page][lang];

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: pathFor(page, lang),
      languages: { ar: pathFor(page, "ar"), en: pathFor(page, "en"), "x-default": pathFor(page, "ar") },
    },
    openGraph: {
      title,
      description,
      type: "website",
      siteName: name,
      locale: lang === "ar" ? "ar_EG" : "en_US",
      images: [{ url: profile.photo, width: profile.photoWidth, height: profile.photoHeight, alt: profile.photoAlt[lang] }],
    },
    twitter: { card: "summary", title, description, images: [profile.photo] },
  };
}
