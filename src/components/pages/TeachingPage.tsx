import { fellowshipGroups } from "@/content/international";
import { ui } from "@/content/site";
import { courseDirectorAndSupervisor, coursesAttended, teachingText } from "@/content/teaching";
import type { Lang } from "@/content/types";
import { EntryList, JumpMenu, PageHeader, Section } from "../ui";

export function TeachingPage({ lang }: { lang: Lang }) {
  const lists = [
    { id: "courses", title: teachingText.courseDirector, entries: courseDirectorAndSupervisor },
    { id: "fellowships", title: teachingText.fellowships, entries: fellowshipGroups.flatMap((group) => group.items) },
    { id: "training", title: teachingText.coursesAttended, entries: coursesAttended },
  ];

  return (
    <>
      <PageHeader title={teachingText.title[lang]} intro={teachingText.intro[lang]}>
        <JumpMenu label={ui.onThisPage[lang]} items={lists.map(({ id, title }) => ({ id, title: title[lang] }))} />
      </PageHeader>
      {lists.map((list) => (
        <Section key={list.id} id={list.id} title={list.title[lang]} count={list.entries.length}>
          <EntryList entries={list.entries} lang={lang} />
        </Section>
      ))}
    </>
  );
}
