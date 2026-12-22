import {
  fellowshipGroups,
  humanitarianService,
  internationalAffiliations,
  internationalAssignments,
  internationalCourses,
  internationalRecognition,
  internationalText as t,
  researchRepresentation,
} from "@/content/international";
import { ui } from "@/content/site";
import type { Lang } from "@/content/types";
import { FellowshipGroups } from "../FellowshipGroups";
import { EntryList, JumpMenu, PageHeader, Section } from "../ui";

export function InternationalPage({ lang }: { lang: Lang }) {
  const sections = [
    { id: "fellowships", title: t.fellowships },
    { id: "courses", title: t.courses },
    { id: "assignments", title: t.assignments },
    { id: "humanitarian", title: t.humanitarian },
    { id: "research", title: t.research },
    { id: "recognition", title: t.recognition },
    { id: "affiliations", title: t.affiliations },
  ];

  return (
    <>
      <PageHeader title={t.title[lang]} intro={t.subtitle[lang]}>
        <JumpMenu label={ui.onThisPage[lang]} items={sections.map(({ id, title }) => ({ id, title: title[lang] }))} />
      </PageHeader>

      <Section id="fellowships" title={t.fellowships[lang]} count={fellowshipGroups.flatMap((group) => group.items).length}>
        <p className="lead">{t.fellowshipsIntro[lang]}</p>
        <FellowshipGroups lang={lang} />
      </Section>

      <Section id="courses" title={t.courses[lang]}>
        <p className="lead">{t.coursesIntro[lang]}</p>
        <EntryList entries={internationalCourses} lang={lang} />
      </Section>

      <Section id="assignments" title={t.assignments[lang]}>
        <EntryList entries={internationalAssignments} lang={lang} />
      </Section>

      <Section id="humanitarian" title={t.humanitarian[lang]}>
        <p className="lead">{t.humanitarianIntro[lang]}</p>
        <EntryList entries={humanitarianService} lang={lang} />
      </Section>

      <Section id="research" title={t.research[lang]}>
        <EntryList entries={researchRepresentation} lang={lang} />
      </Section>

      <Section id="recognition" title={t.recognition[lang]}>
        <EntryList entries={internationalRecognition} lang={lang} />
      </Section>

      <Section id="affiliations" title={t.affiliations[lang]}>
        <EntryList entries={internationalAffiliations} lang={lang} />
      </Section>
    </>
  );
}
