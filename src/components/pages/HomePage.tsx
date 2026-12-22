import Image from "next/image";
import Link from "next/link";
import { conferences } from "@/content/conferences";
import { biography, currentPositions, expertise, homeText, pageSummaries, profile } from "@/content/profile";
import { publications } from "@/content/publications";
import { pathFor } from "@/content/routes";
import { contactDetails, navLabels, phoneHref, ui } from "@/content/site";
import { coursesDirected, regionalTraining } from "@/content/teaching";
import { supervisedTheses } from "@/content/theses";
import type { Lang } from "@/content/types";
import { BookButton, Section } from "../ui";

const explorePages = ["career", "international", "research", "teaching", "awards", "community"] as const;

export function HomePage({ lang }: { lang: Lang }) {
  const figures = [
    { value: publications.length, label: homeText.highlights.publications, page: "research" as const },
    { value: conferences.length, label: homeText.highlights.conferences, page: "research" as const },
    { value: supervisedTheses.length, label: homeText.highlights.theses, page: "research" as const },
    { value: coursesDirected.length + regionalTraining.length, label: homeText.highlights.courses, page: "teaching" as const },
  ];

  return (
    <>
      <div className="hero">
        <div className="wrap">
          <div>
            <h1>{profile.name[lang]}</h1>
            <p className="hero-headline">{profile.headline[lang]}</p>
            <div className="hero-actions">
              <BookButton lang={lang} />
              <Link className="button" href={pathFor("career", lang)}>
                {navLabels.career[lang]}
              </Link>
            </div>
          </div>
          <div className="portrait">
            <Image src={profile.photo} alt={profile.photoAlt[lang]} width={profile.photoWidth} height={profile.photoHeight} priority />
            <div className="flow-scale" aria-hidden="true" />
          </div>
        </div>
      </div>

      <Section title={homeText.positionsTitle[lang]}>
        <ul className="entries">
          {currentPositions.map((position) => (
            <li key={position.title.en}>
              <p className="entry-period">{position.since?.[lang]}</p>
              <div>
                <h3>{position.title[lang]}</h3>
                <p>{position.place[lang]}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={homeText.aboutTitle[lang]}>
        <div className="prose">
          {biography.map((paragraph) => (
            <p key={paragraph.en}>{paragraph[lang]}</p>
          ))}
        </div>
      </Section>

      <Section title={homeText.expertiseTitle[lang]}>
        <ul className="expertise">
          {expertise.map((area) => (
            <li key={area.title.en}>
              <h3>{area.title[lang]}</h3>
              <p>{area.description[lang]}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={homeText.highlightsTitle[lang]}>
        <ul className="figures">
          {figures.map((figure) => (
            <li key={figure.label.en}>
              <strong>{figure.value}</strong>
              <Link href={pathFor(figure.page, lang)}>{figure.label[lang]}</Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={homeText.exploreTitle[lang]}>
        <ul className="explore">
          {explorePages.map((page) => (
            <li key={page}>
              <Link href={pathFor(page, lang)}>
                <h3>{navLabels[page][lang]}</h3>
                <p>{pageSummaries[page][lang]}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <div className="section booking-band">
        <div className="wrap">
          <h2>{homeText.bookingTitle[lang]}</h2>
          <div className="booking-actions">
            <BookButton lang={lang} />
            <p>
              {ui.orCall[lang]}: <a href={phoneHref} dir="ltr">{contactDetails.phone}</a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
