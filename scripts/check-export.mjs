// Checks the built site in out/. Run `npm run build` first.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const load = (name) => import(`../src/content/${name}.ts`);
const [routes, publications, conferences, theses, teaching, awards, community, career, site, international, profile] = await Promise.all(
  ["routes", "publications", "conferences", "theses", "teaching", "awards", "community", "career", "site", "international", "profile"].map(load),
);

const LANGS = ["ar", "en"];
const fileFor = (page, lang) => {
  const path = routes.pathFor(page, lang);
  return path === "/" ? "out/index.html" : `out${path}.html`;
};

/** Rendered markup only: scripts carry a second copy of the data. */
const read = (file) => {
  assert.ok(existsSync(file), `${file} was not built`);
  return readFileSync(file, "utf8").replace(/<script\b[\s\S]*?<\/script>/g, "");
};
const decode = (html) =>
  html
    .replace(/<!-- -->/g, "")
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

const contains = (page, lang, texts) => {
  const html = decode(read(fileFor(page, lang)));
  for (const text of texts) assert.ok(html.includes(text), `${page} (${lang}) is missing: ${text}`);
};
const translated = (entries, lang) =>
  entries.flatMap((e) => [e.title[lang], e.place?.[lang], e.note?.[lang], ...(e.points ?? []).map((p) => p[lang])].filter(Boolean));

test("every page and the 404 page are built with the right language and direction", () => {
  for (const page of routes.PAGE_KEYS) {
    assert.match(read(fileFor(page, "ar")), /<html[^>]*lang="ar"[^>]*dir="rtl"/, page);
    assert.match(read(fileFor(page, "en")), /<html[^>]*lang="en"[^>]*dir="ltr"/, page);
  }
  const notFound = decode(read("out/404.html"));
  assert.ok(notFound.includes("الصفحة غير موجودة") && notFound.includes("Page not found"));
});

test("every research item is on the research pages, marked as English", () => {
  const titles = [...publications.publications, ...conferences.conferences, ...theses.supervisedTheses].map((i) => i.title);
  for (const lang of LANGS) {
    contains("research", lang, titles);
    contains("research", lang, career.degrees.flatMap((d) => (d.thesis ? [d.thesis] : [])));
    const html = decode(read(fileFor("research", lang)));
    for (const title of titles) {
      const at = html.indexOf(title);
      const openingTag = html.slice(html.lastIndexOf("<", at), at);
      assert.ok(openingTag.includes('lang="en"') && openingTag.includes('dir="ltr"'), `not marked English: ${title}`);
    }
  }
});

test("every list item reaches its page in both languages", () => {
  for (const lang of LANGS) {
    contains("career", lang, translated([...career.certifications, ...career.appointments, ...career.leadership, ...career.assignments, ...career.degrees], lang));
    contains("teaching", lang, translated([...teaching.courseDirectorAndSupervisor, ...international.fellowshipGroups.flatMap((g) => g.items), ...teaching.coursesAttended], lang));
    contains("awards", lang, translated([...awards.honoraryAwards, ...awards.otherHonors, ...awards.memberships], lang));
    contains("community", lang, translated(community.activities, lang));
  }
});

test("no placeholders or removed content are visible", () => {
  for (const page of routes.PAGE_KEYS) {
    for (const lang of LANGS) {
      assert.doesNotMatch(read(fileFor(page, lang)), /\[Phone Number\]|\bPhD\b|Evelyn|href="#"|TODO/, `${page} (${lang})`);
    }
  }
});

test("the consultation page matches the booking setting", () => {
  for (const lang of LANGS) {
    const html = decode(read(fileFor("consultation", lang)));
    const address = site.bookingUrl(lang);
    if (address) {
      assert.ok(html.includes(`<iframe`) && html.includes(address), lang);
    } else {
      assert.doesNotMatch(html, /<iframe/);
      assert.ok(html.includes(site.consultationText.soonTitle[lang]));
    }
    assert.ok(html.includes(site.consultationText.emergencyText[lang]));
  }
});

test("the clinic phone, address and map reach the consultation page, and the phone reaches every footer", () => {
  const { contactDetails } = site;
  const tel = `tel:${contactDetails.phone.replace(/\s/g, "")}`;
  for (const lang of LANGS) {
    const html = decode(read(fileFor("consultation", lang)));
    for (const text of [tel, contactDetails.address[lang], contactDetails.mapUrl, "output=embed"]) {
      assert.ok(html.includes(text), `consultation (${lang}) is missing: ${text}`);
    }
    for (const page of routes.PAGE_KEYS) {
      assert.ok(decode(read(fileFor(page, lang))).includes(tel), `${page} (${lang}) has no phone link`);
    }
  }
});

test("pages are ready to share: icon, link preview and language alternates", () => {
  for (const lang of LANGS) {
    const html = read(fileFor("home", lang));
    assert.match(html, /rel="icon"/);
    assert.match(html, /property="og:image"/);
    assert.match(html, /hrefLang="ar"|hreflang="ar"/);
    assert.match(html, /hrefLang="en"|hreflang="en"/);
  }
  assert.ok(existsSync("out/sitemap.xml") && existsSync("out/robots.txt"));
  assert.equal((readFileSync("out/sitemap.xml", "utf8").match(/<loc>/g) ?? []).length, routes.PAGE_KEYS.length * 2);
});

test("every page carries the developer credit with both links, and her email is on the consultation page", () => {
  const { developerCredit, contactDetails } = site;
  for (const lang of LANGS) {
    for (const page of routes.PAGE_KEYS) {
      const html = decode(read(fileFor(page, lang)));
      for (const text of [developerCredit.name[lang], developerCredit.role[lang], developerCredit.linkedin, `mailto:${developerCredit.email}`]) {
        assert.ok(html.includes(text), `${page} (${lang}) footer is missing: ${text}`);
      }
    }
    assert.ok(decode(read(fileFor("consultation", lang))).includes(`mailto:${contactDetails.email}`), `consultation (${lang}) has no email link`);
  }
});

test("the old credential name and the old photo are gone", () => {
  for (const lang of LANGS) {
    for (const page of routes.PAGE_KEYS) {
      assert.doesNotMatch(read(fileFor(page, lang)), /ARDCS|Profile-picture/, `${page} (${lang})`);
    }
  }
});

test("the sitemap, canonical links and link preview use the public address", () => {
  const base = "https://portofoilio-nine.vercel.app";
  const sitemap = readFileSync("out/sitemap.xml", "utf8");
  assert.ok(sitemap.includes(`<loc>${base}</loc>`) && sitemap.includes(`<loc>${base}/en/career</loc>`));
  assert.doesNotMatch(sitemap, /localhost|dr\.sahar-sheta/);
  const html = read(fileFor("home", "ar"));
  assert.ok(html.includes(`content="${base}/sahar-sheta.jpg"`), "link preview image address");
  assert.ok(html.includes(`rel="canonical" href="${base}"`), "canonical address");
});

test("the about text, expertise, virtual-consultation button and Abu El-Reesh line are on the home page", () => {
  for (const lang of LANGS) {
    const texts = [...profile.biography.map((p) => p[lang]), ...profile.expertise.flatMap((a) => [a.title[lang], a.description[lang]]), site.ui.bookOnline[lang], profile.currentPositions[0].place[lang]];
    contains("home", lang, texts);
  }
});

test("the international tab holds every section, and the fellowships also sit under Career after the degrees", () => {
  for (const lang of LANGS) {
    const groups = international.fellowshipGroups;
    contains("international", lang, [
      international.internationalText.title[lang],
      international.internationalText.subtitle[lang],
      ...groups.map((g) => g.country[lang]),
      ...translated(groups.flatMap((g) => g.items), lang),
      ...translated([...international.internationalCourses, ...international.internationalAssignments, ...international.humanitarianService, ...international.researchRepresentation, ...international.internationalRecognition, ...international.internationalAffiliations], lang),
    ]);
    const careerHtml = decode(read(fileFor("career", lang)));
    // The last mention of each heading is the section itself; the jump menu above it repeats the titles.
    const at = (heading) => careerHtml.lastIndexOf(heading);
    const [degrees, fellowships, certifications] = [career.careerText.degrees[lang], international.internationalText.fellowships[lang], career.careerText.certifications[lang]].map(at);
    assert.ok(degrees > 0 && degrees < fellowships && fellowships < certifications, `career (${lang}): fellowships must sit between degrees and certifications`);
    contains("career", lang, [...groups.map((g) => g.country[lang]), ...translated(groups.flatMap((g) => g.items), lang)]);
  }
});

test("teaching has one combined course director section and no separate regional section", () => {
  for (const lang of LANGS) {
    const html = decode(read(fileFor("teaching", lang)));
    assert.ok(html.includes(teaching.teachingText.courseDirector[lang]));
    assert.ok(!html.includes("International and regional medical training") && !html.includes("التدريب الطبي الإقليمي والدولي"));
  }
});
