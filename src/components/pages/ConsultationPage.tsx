import { bookingUrl, consultationText as t, contactDetails, phoneHref } from "@/content/site";
import type { Lang } from "@/content/types";
import { PageHeader, Section } from "../ui";

export function ConsultationPage({ lang }: { lang: Lang }) {
  const address = bookingUrl(lang);
  const contacts = [
    { label: t.email, value: contactDetails.email, href: `mailto:${contactDetails.email}` },
    { label: t.phone, value: contactDetails.phone, href: phoneHref },
    { label: t.address, value: contactDetails.address[lang] },
  ].filter((contact) => contact.value);

  return (
    <>
      <PageHeader title={t.title[lang]} />

      <div className="section">
        <div className="wrap">
          <div className="notice" role="note">
            <h2>{t.emergencyTitle[lang]}</h2>
            <p>{t.emergencyText[lang]}</p>
          </div>
        </div>
      </div>

      {address ? (
        <>
          <Section title={t.stepsTitle[lang]}>
            <ol className="steps">
              {t.steps.map((step) => (
                <li key={step.en}>{step[lang]}</li>
              ))}
            </ol>
          </Section>
          <div className="section">
            <div className="wrap">
              <iframe className="calendly" src={address} title={t.frameTitle[lang]} loading="lazy" />
              <p className="booking-extra">
                <a href={address} target="_blank" rel="noopener noreferrer">
                  {t.openExternal[lang]}
                </a>
              </p>
            </div>
          </div>
        </>
      ) : (
        <div className="section">
          <div className="wrap">
            <div className="soon">
              <h2>{t.soonTitle[lang]}</h2>
            </div>
          </div>
        </div>
      )}

      <Section title={t.contactTitle[lang]}>
        <div className="clinic">
          <dl className="contact-list">
            {contacts.map((contact) => (
              <div key={contact.label.en}>
                <dt>{contact.label[lang]}</dt>
                <dd>{contact.href ? <a href={contact.href} dir="ltr">{contact.value}</a> : contact.value}</dd>
              </div>
            ))}
            <div>
              <a className="button" href={contactDetails.mapUrl} target="_blank" rel="noopener noreferrer">
                {t.openMap[lang]}
              </a>
            </div>
          </dl>
          <iframe className="map" src={contactDetails.mapEmbedUrl} title={t.mapTitle[lang]} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </Section>
    </>
  );
}
