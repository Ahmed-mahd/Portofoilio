import { awardsText, honoraryAwards, memberships, otherHonors } from "@/content/awards";
import type { Lang } from "@/content/types";
import { EntryList, PageHeader, Section } from "../ui";

export function AwardsPage({ lang }: { lang: Lang }) {
  return (
    <>
      <PageHeader title={awardsText.title[lang]} intro={awardsText.intro[lang]} />
      <Section title={awardsText.honoraryAwards[lang]}>
        <EntryList entries={honoraryAwards} lang={lang} />
      </Section>
      <Section title={awardsText.otherHonors[lang]}>
        <EntryList entries={otherHonors} lang={lang} />
      </Section>
      <Section title={awardsText.memberships[lang]} count={memberships.length}>
        <EntryList entries={memberships} lang={lang} />
      </Section>
    </>
  );
}
