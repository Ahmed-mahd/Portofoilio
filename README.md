# Prof. Sahar Shaker Sheta — portfolio website

A bilingual website (Arabic by default, English at `/en`) with eight pages: home, career, international experience, research, teaching and training, awards and memberships, community service, and virtual consultation.

## Run it

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Edit the content

All text lives in `src/content/`. Each translated item has an `ar` and an `en` version.

| To change | File |
|---|---|
| Calendly address, email, phone, clinic address | `site.ts` |
| Name, photo, current positions, biography, expertise | `profile.ts` |
| Degrees, appointments, leadership, assignments | `career.ts` |
| Fellowships and the international experience page | `international.ts` |
| Research | `publications.ts`, `conferences.ts`, `theses.ts`, `remedy.ts` |
| Courses, fellowships | `teaching.ts` |
| Awards, memberships | `awards.ts` |
| Volunteer work | `community.ts` |

To switch on online booking, paste the Calendly address into `bookingUrls` in `src/content/site.ts`.

## Check it

```bash
npm run lint
npm run check:content
npm run build
npm run check:export
```

`check:content` expects a fixed number of items in each list. When you add an item, update its count in `scripts/check-content.mjs`. The checks need Node 22.6 or newer.

See [deployment-plan.md](./deployment-plan.md) for publishing to GitHub and Vercel.
