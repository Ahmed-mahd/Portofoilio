import { fellowshipGroups } from "@/content/international";
import type { Lang } from "@/content/types";
import { EntryList } from "./ui";

/** Her fellowships, grouped by country. */
export function FellowshipGroups({ lang }: { lang: Lang }) {
  return fellowshipGroups.map((group) => (
    <div className="country" key={group.country.en}>
      <h3>{group.country[lang]}</h3>
      <EntryList entries={group.items} lang={lang} level={4} />
    </div>
  ));
}
