import { appointments, assignments, careerText, certifications, degrees, leadership } from "@/content/career";
import { internationalText } from "@/content/international";
import { ui } from "@/content/site";
import type { Lang } from "@/content/types";
import { FellowshipGroups } from "../FellowshipGroups";
import { En, EntryList, JumpMenu, PageHeader, Section } from "../ui";

export function CareerPage({ lang }: { lang: Lang }) {
  const lists = [
    { id: "certifications", title: careerText.certifications, entries: certifications },
    { id: "appointments", title: careerText.appointments, entries: appointments },
    { id: "leadership", title: careerText.leadership, entries: leadership },
    { id: "assignments", title: careerText.assignments, entries: assignments },
  ];

  return (
    <>
      <PageHeader title={careerText.title[lang]} intro={careerText.intro[lang]}>
        <JumpMenu
          label={ui.onThisPage[lang]}
          items={[{ id: "degrees", title: careerText.degrees }, { id: "fellowships", title: internationalText.fellowships }, ...lists].map(({ id, title }) => ({ id, title: title[lang] }))}
        />
      </PageHeader>

      <Section id="degrees" title={careerText.degrees[lang]}>
        <ul className="entries">
          {degrees.map((degree) => (
            <li key={degree.title.en}>
              <p className="entry-period">{degree.year}</p>
              <div>
                <h3>{degree.title[lang]}</h3>
                <p>{degree.place[lang]}</p>
                {degree.honors && <p>{degree.honors[lang]}</p>}
                {degree.thesis && (
                  <p className="entry-note">
                    {careerText.thesis[lang]}: <En>{degree.thesis}</En>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="fellowships" title={internationalText.fellowships[lang]}>
        <FellowshipGroups lang={lang} />
      </Section>

      {lists.map((list) => (
        <Section key={list.id} id={list.id} title={list.title[lang]}>
          <EntryList entries={list.entries} lang={lang} />
        </Section>
      ))}
    </>
  );
}
