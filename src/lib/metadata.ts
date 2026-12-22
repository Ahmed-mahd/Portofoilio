import type { Metadata } from "next";
import { pageSummaries, profile } from "@/content/profile";
import { PAGE_KEYS, pathFor, type PageKey } from "@/content/routes";
import { consultationText, navLabels } from "@/content/site";
import type { Lang } from "@/content/types";

// The public address, used for link previews, the sitemap and canonical links.
// Change it when the site moves to its own domain (or set NEXT_PUBLIC_SITE_URL).
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://portofoilio-nine.vercel.app";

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
