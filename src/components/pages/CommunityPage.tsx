import { activities, communityText } from "@/content/community";
import type { Lang } from "@/content/types";
import { EntryList, PageHeader, Section } from "../ui";

export function CommunityPage({ lang }: { lang: Lang }) {
  return (
    <>
      <PageHeader title={communityText.title[lang]} intro={communityText.intro[lang]} />
      {(["missions", "campaigns"] as const).map((group) => (
        <Section key={group} title={communityText[group][lang]}>
          <EntryList entries={activities.filter((activity) => activity.group === group)} lang={lang} />
        </Section>
      ))}
    </>
  );
}
