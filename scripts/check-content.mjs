// Checks that the content files hold everything in the design, in both languages.
import assert from "node:assert/strict";
import { test } from "node:test";

const load = (name) => import(`../src/content/${name}.ts`);

const [routes, site, profile, career, publications, conferences, theses, remedy, teaching, awards, community, international] =
  await Promise.all(
    ["routes", "site", "profile", "career", "publications", "conferences", "theses", "remedy", "teaching", "awards", "community", "international"].map(load),
  );

test("every list has the expected number of items", () => {
  const counts = {
    journals: [publications.publications, 36],
    conferences: [conferences.conferences, 30],
    supervisedTheses: [theses.supervisedTheses, 21],
    ownTheses: [career.degrees.filter((d) => d.thesis), 2],
    courseDirectorAndSupervisor: [teaching.courseDirectorAndSupervisor, 12],
    fellowships: [international.fellowshipGroups.flatMap((group) => group.items), 7],
    fellowshipCountries: [international.fellowshipGroups, 4],
    internationalCourses: [international.internationalCourses, 2],
    internationalAssignments: [international.internationalAssignments, 2],
    internationalAffiliations: [international.internationalAffiliations, 7],
    coursesAttended: [teaching.coursesAttended, 3],
    honors: [awards.honoraryAwards, 3],
    memberships: [awards.memberships, 12],
    community: [community.activities, 9],
    degrees: [career.degrees, 3],
    appointments: [career.appointments, 5],
    assignments: [career.assignments, 4],
    expertise: [profile.expertise, 5],
    biography: [profile.biography, 6],
  };
  for (const [name, [list, expected]] of Object.entries(counts)) {
    assert.equal(list.length, expected, name);
  }
});

test("her newer dates are used", () => {
  assert.deepEqual(career.degrees.map((d) => d.year), ["1998", "1993", "1989"]);
  assert.equal(remedy.remedy.period, "2010–2022");
});

test("every translated field has Arabic and English", () => {
  let seen = 0;
  const walk = (value, path) => {
    if (!value || typeof value !== "object") return;
    if ("ar" in value || "en" in value) {
      // Per-language settings that may be left empty, not translations.
      if (path.endsWith("bookingUrls") || path.endsWith("contactDetails.address")) return;
      for (const lang of ["ar", "en"]) {
        assert.ok(typeof value[lang] === "string" && value[lang].trim(), `${path}.${lang} is empty`);
      }
      // The language toggle is written in the language it switches to.
      if (!path.endsWith("ui.switchLanguage")) assert.match(value.ar, /[؀-ۿ]/, `${path}.ar has no Arabic text`);
      seen += 1;
      return;
    }
    for (const [key, child] of Object.entries(value)) walk(child, `${path}.${key}`);
  };
  const modules = { site, profile, career, publications, conferences, theses, remedy, teaching, awards, community };
  for (const [name, mod] of Object.entries(modules)) walk({ ...mod }, name);
  assert.ok(seen > 150, `only ${seen} translated fields found`);
});

test("publication links are https and point to a specific item", () => {
  const generic = [/scholar\.cu\.edu\.eg/, /scholar\.google/, /\/imemrf\/?$/];
  for (const { title, url } of [...publications.publications, ...conferences.conferences, ...theses.supervisedTheses]) {
    if (url === undefined) continue;
    assert.match(url, /^https:\/\//, title);
    assert.ok(!generic.some((pattern) => pattern.test(url)), `generic link on ${title}`);
  }
});

test("no membership numbers or verification notes are published", () => {
  // A membership shows its starting year only: no number in its title and no number label.
  assert.doesNotMatch(JSON.stringify(awards), /Membership No|No\. ?\d|رقم العضوية|\d{5,}/i);
  for (const { title } of awards.memberships) {
    assert.doesNotMatch(`${title.ar} ${title.en}`, /\d/, title.en);
  }
  assert.doesNotMatch(JSON.stringify([publications, conferences, theses]), /verif|requester|CV-listed/i);
});

test("paths exist for both languages", () => {
  assert.equal(routes.pathFor("home", "ar"), "/");
  assert.equal(routes.pathFor("home", "en"), "/en");
  assert.equal(routes.pathFor("research", "ar"), "/research");
  assert.equal(routes.pathFor("research", "en"), "/en/research");
});

test("any address maps to a real page for the language toggle", () => {
  for (const page of routes.PAGE_KEYS) {
    for (const lang of ["ar", "en"]) {
      assert.equal(routes.pageFromPath(routes.pathFor(page, lang)), page);
    }
  }
  assert.equal(routes.pageFromPath("/en/research/"), "research");
  assert.equal(routes.pageFromPath("/research.html"), "research");
  assert.equal(routes.pageFromPath("/en/"), "home");
  assert.equal(routes.pageFromPath("/nope"), "home");
});

test("booking is shown only for a real Calendly address", () => {
  const bad = ["", "  ", "#", "calendly.com/x", "http://calendly.com/x", "https://evil.com/x", "https://calendly.com.evil.com/x", "https://calendly.com/", "https://calendly.com"];
  for (const address of bad) {
    assert.equal(site.bookingUrl("ar", { ar: address, en: "" }), null, JSON.stringify(address));
  }
  const good = "https://calendly.com/example/consultation";
  assert.equal(site.bookingUrl("en", { ar: "", en: good }), good);
  // One address serves both languages when only one is set.
  assert.equal(site.bookingUrl("ar", { ar: "", en: good }), good);
  assert.equal(site.bookingUrl("en", { ar: good, en: "" }), good);
});

test("the clinic details and booking address are filled in", () => {
  const { contactDetails, bookingUrl } = site;
  assert.equal(contactDetails.phone.replace(/\s/g, ""), "+201212100858");
  assert.match(contactDetails.address.ar, /90 .*وادي النيل.*الدور الثاني.*المهندسين/);
  assert.match(contactDetails.address.en, /90 Wadi El Nile Street.*Mohandessin/);
  assert.match(contactDetails.mapUrl, /^https:\/\/maps\.app\.goo\.gl\/zBZQ5tYCgbnB1mSr9$/);
  for (const lang of ["ar", "en"]) assert.equal(bookingUrl(lang), "https://calendly.com/sssheta");
});

test("her email, the sonography credential and the developer credit are correct", () => {
  assert.equal(site.contactDetails.email, "Sssheta@yahoo.com");
  const credential = career.certifications[0];
  assert.equal(credential.title.en, "RDCS (ARDMS)");
  assert.match(credential.place.en, /Registered Diagnostic Cardiac Sonographer.*American Registry for Diagnostic Medical Sonography/);
  assert.doesNotMatch(JSON.stringify(career), /ARDCS|American Board of Diagnostic/);
  assert.equal(site.developerCredit.name.en, "Ahmed Mahmoud Yousef");
  assert.equal(site.developerCredit.linkedin, "https://www.linkedin.com/in/ahmed-mahmoud-4b719a1a5");
  assert.equal(site.developerCredit.email, "ahmedmahmoudyousef@gmail.com");
});

test("her wording is used: about text, catheterization, virtual consultation, Abu El-Reesh line", () => {
  assert.match(profile.biography[0].en, /^Professor Sahar Shaker Sheta is a distinguished Professor of Pediatrics and Pediatric Cardiology/);
  assert.match(profile.biography[0].ar, /^الأستاذة الدكتورة سحر شاكر شتا|^تُعد الأستاذة الدكتورة سحر شاكر شتا/);
  assert.ok(profile.expertise.some((area) => area.title.en === "Pediatric cardiac catheterization" && area.title.ar === "القسطرة القلبية للأطفال"));
  assert.equal(site.ui.bookOnline.en, "Book a virtual consultation");
  assert.equal(site.consultationText.title.en, "Book a virtual consultation");
  assert.equal(profile.currentPositions[0].place.ar, "مستشفى أبو الريش للأطفال، القصر العيني، جامعة القاهرة");
});

test("the international tab exists in both languages, and the sonography credential is RDCS (ARDMS)", () => {
  assert.ok(routes.PAGE_KEYS.includes("international"));
  assert.equal(routes.pathFor("international", "ar"), "/international");
  assert.equal(routes.pathFor("international", "en"), "/en/international");
  assert.equal(routes.pageFromPath("/en/international/"), "international");
  assert.equal(site.navLabels.international.en, "International Experience");
  assert.ok(international.internationalAffiliations.some((entry) => entry.title.en === "RDCS (ARDMS)"));
  assert.doesNotMatch(JSON.stringify(international), /ARDCS|Grand Turk and/);
  assert.ok(international.internationalAffiliations.some((entry) => /Fellow and Member, American Society of Echocardiography/.test(entry.title.en)));
});
