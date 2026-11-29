import type { ReactNode } from "react";
import { degrees } from "@/content/career";
import { conferenceGroups, conferences } from "@/content/conferences";
import { publicationGroups, publications, type Publication } from "@/content/publications";
import { remedy, researchText, scholarUrl, universityProfileUrl } from "@/content/remedy";
import { ui } from "@/content/site";
import { supervisedTheses, thesisGroups } from "@/content/theses";
import type { Lang, Text } from "@/content/types";
import { En, EntryList, JumpMenu, PageHeader, Section } from "../ui";

type Group = { id: string; label: Text; from: number; to: number };

/** Collapsible year groups. The first starts open; all text is in the page either way. */
function Grouped<T extends { year: string; title: string }>({
  items,
  groups,
  lang,
  render,
}: {
  items: T[];
  groups: Group[];
  lang: Lang;
  render: (item: T) => ReactNode;
}) {
  return groups.map((group, index) => {
    const inGroup = items.filter((item) => {
      const year = Number.parseInt(item.year, 10) || 0;
      return year >= group.from && year <= group.to;
    });
    return (
      <details className="group" key={group.id} open={index === 0}>
        <summary>
          {group.label[lang]}
          <span className="count">({inGroup.length})</span>
        </summary>
        <ul className="records">
          {inGroup.map((item) => (
            <li key={`${item.year}${item.title}${index}`}>{render(item)}</li>
          ))}
        </ul>
      </details>
    );
  });
}

/** `about` names the item for screen readers, since many links share a label. */
function RecordLink({ url, label, about }: { url: string; label: string; about?: string }) {
  return (
    <a className="record-link" href={url} target="_blank" rel="noopener noreferrer" aria-label={about && `${label}: ${about}`}>
      {label}
    </a>
  );
}

function PublicationRecord({ item, lang }: { item: Publication; lang: Lang }) {
  return (
    <>
      <h3>
        <En>{item.title}</En>
      </h3>
      {item.authors && (
        <p>
          <En>{item.authors}</En>
        </p>
      )}
      <p>
        <En>
          <cite>{item.journal}</cite>
          {item.year && `, ${item.year}`}
          {item.details && `. ${item.details}`}
        </En>
      </p>
      {item.tag && <span className="tag">{item.tag[lang]}</span>}{" "}
      {item.url && <RecordLink url={item.url} label={ui.viewPublication[lang]} about={item.title} />}
    </>
  );
}

export function ResearchPage({ lang }: { lang: Lang }) {
  const ownTheses = degrees.filter((degree) => degree.thesis);
  const sections = [
    { id: "publications", title: researchText.publications },
    { id: "conferences", title: researchText.conferences },
    { id: "theses", title: researchText.theses },
    { id: "own-research", title: researchText.ownTheses },
    { id: "remedy", title: researchText.remedy },
  ];

  return (
    <>
      <PageHeader title={researchText.title[lang]} intro={researchText.intro[lang]}>
        <JumpMenu label={ui.onThisPage[lang]} items={sections.map(({ id, title }) => ({ id, title: title[lang] }))} />
      </PageHeader>

      <Section id="publications" title={researchText.publications[lang]} count={publications.length}>
        <Grouped items={publications} groups={publicationGroups} lang={lang} render={(item) => <PublicationRecord item={item} lang={lang} />} />
        <p className="record-meta">
          <RecordLink url={universityProfileUrl} label={researchText.universityProfile[lang]} />
          <RecordLink url={scholarUrl} label={researchText.scholar[lang]} />
        </p>
      </Section>

      <Section id="conferences" title={researchText.conferences[lang]} count={conferences.length}>
        <Grouped
          items={conferences}
          groups={conferenceGroups}
          lang={lang}
          render={(item) => (
            <>
              <h3>
                <En>{item.title}</En>
              </h3>
              {item.authors && (
                <p>
                  <En>{item.authors}</En>
                </p>
              )}
              <p>
                <En>{item.venue}</En>
              </p>
              {item.details && (
                <p>
                  <En>{item.details}</En>
                </p>
              )}
              <p className="record-meta">
                {item.year && <span className="year">{item.year}</span>}
                {item.place && <span>{item.place[lang]}</span>}
                {item.tag && <span className="tag">{item.tag[lang]}</span>}
              </p>
              {item.url && <RecordLink url={item.url} label={researchText.viewRecord[lang]} about={item.title} />}
            </>
          )}
        />
      </Section>

      <Section id="theses" title={researchText.theses[lang]} count={supervisedTheses.length}>
        <Grouped
          items={supervisedTheses}
          groups={thesisGroups}
          lang={lang}
          render={(item) => (
            <>
              <h3>
                <En>{item.title}</En>
              </h3>
              <p className="record-meta">
                <span className="year" dir="ltr">{item.year}</span>
                <span>{item.degree[lang]}</span>
                {item.university && <span>{item.university[lang]}</span>}
                {item.student && (
                  <span>
                    {researchText.supervisedStudent[lang]}: <bdi>{item.student}</bdi>
                  </span>
                )}
              </p>
              {item.url && <RecordLink url={item.url} label={researchText.viewRecord[lang]} about={item.title} />}
            </>
          )}
        />
      </Section>

      <Section id="own-research" title={researchText.ownTheses[lang]} count={ownTheses.length}>
        <ul className="entries">
          {ownTheses.map((degree) => (
            <li key={degree.title.en}>
              <p className="entry-period">{degree.year}</p>
              <div>
                <h3>
                  <En>{degree.thesis}</En>
                </h3>
                <p>{degree.title[lang]}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="remedy" title={researchText.remedy[lang]}>
        <div className="prose">
          <p>{remedy.description[lang]}</p>
        </div>
        <div className="subsection">
          <EntryList lang={lang} entries={[{ period: remedy.period, title: remedy.role }, remedy.meetings]} />
        </div>
        <div className="subsection">
          <h3>{researchText.remedyPublications[lang]}</h3>
          <ul className="records">
            {publications
              .filter((item) => item.title.includes("REMEDY"))
              .map((item) => (
                <li key={item.title}>
                  <PublicationRecord item={item} lang={lang} />
                </li>
              ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
