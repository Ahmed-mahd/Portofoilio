import type { Metadata } from "next";
import { pageSummaries, profile } from "@/content/profile";
import { consultationText, navLabels } from "@/content/site";
import type { PageKey } from "@/content/routes";
import type { Lang } from "@/content/types";

export function pageMetadata(page: PageKey, lang: Lang): Metadata {
  const name = profile.name[lang];
  const title = page === "home" ? `${name} | ${profile.headline[lang]}` : `${navLabels[page][lang]} | ${name}`;
  const description =
    page === "home" ? profile.headline[lang] : page === "consultation" ? consultationText.title[lang] : pageSummaries[page][lang];

  return {
    title,
    description,
    openGraph: { title, description, type: "website", locale: lang === "ar" ? "ar_EG" : "en_US" },
  };
}
