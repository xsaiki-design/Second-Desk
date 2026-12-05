# Second Desk at U of T — website

## Core pillar

> **Join Our UofT Volunteer TA Program at John Polanyi!** Open to all passionate UofT students at any point in the semester, committed to making a difference in education and supporting students and teachers. We encourage volunteers to come in on a consistent, weekly basis, but the schedule, and how you want to be part of the Second Desk community and the community at John Polanyi, is yours. Help out whenever you can, as much as you're comfortable with, teach across different subjects, and get involved in the areas you care about most.

All messaging about the club, including this site, the forms, posters, slides and emails, should start from this idea. Read [docs/core-pillars.md](docs/core-pillars.md) before writing or changing anything. It explains what the pillar means in practice and gives a checklist.

---

A small static website that gets UofT students to apply as volunteers and teachers to request one. Both actions link out to open Microsoft Forms. The site collects no personal data and uses no cookies, analytics or third-party scripts.

**Public URL:** [NOT DEPLOYED YET] (it will be https://xsaiki-design.github.io/Second-Desk/ once GitHub Pages is switched on, see "Deploying" below)

Pages: Home `/`, How it works `/how-it-works`, Volunteer `/volunteer`, For teachers `/teachers`, About `/about`, Contact `/contact`.

## Running it on your computer

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:4321. The page reloads as you edit files.

To build the finished site into the `dist/` folder:

```bash
npm run build
```

To check the site against the brief (type check, one heading per page, no trackers, flags work, links come from `config.ts`, and so on). It ends by listing what's still to fill in:

```bash
npm run check
```

## Editing text

All page text lives in Markdown files in `src/content/`, one per page. You never need to touch the code to change wording.

| File | Page |
| --- | --- |
| `home.md` | Home: tagline, intro, the three cards, stats labels |
| `how-it-works.md` | How it works: the 9 volunteer steps and the 4 teacher steps (the teacher steps also show on For teachers) |
| `volunteer.md` | Volunteer: intro, the commitment, ground rules, FAQ |
| `role.md` | The "Volunteers do / don't" table, shown on Volunteer and For teachers |
| `teachers.md` | For teachers: intro, headings, the clearance line |
| `about.md` | About: why it exists, mission, the recognition line |
| `contact.md` | Contact: intro and the safety line |
| `not-found.md` | The "page not found" page |

Each file has two parts:

- **Between the `---` lines at the top** (front matter): short pieces of text such as headings, steps and FAQ questions. Keep the layout of `name: value` and the `- ` list dashes as they are, and only change the words after the colons.
- **Below the second `---`** (only in `volunteer.md` and `about.md`): ordinary Markdown. `## ` starts a heading, `- ` starts a bullet, `**bold**` is bold.

Two words are filled in automatically from `src/config.ts`, so type them exactly as shown:

- `{theSchool}` becomes "the school", or "John Polanyi Collegiate Institute" once `showSchoolName` is on.
- `{school}` becomes "a TDSB high school in Toronto", or "John Polanyi Collegiate Institute, a TDSB high school in Toronto" once `showSchoolName` is on.
- `{vscCost}` becomes whatever `vscCost` says in `config.ts`.

**Content rules (from the brief):** use only facts the club has confirmed. No invented statistics, quotes or testimonials; no photos of students and no student names; never publish the TDSB organization code, school timetables or any teacher's contact details.

## Changing links, stats and settings

Everything else is in **`src/config.ts`**. Change a value there and every page that uses it updates on the next build.

| Setting | What it does |
| --- | --- |
| `volunteerFormUrl` | Every "Apply now on Microsoft Forms" button |
| `volunteerFormProvider` | The words after "on" in those buttons |
| `teacherFormUrl` | Every "Request a volunteer on Microsoft Forms" button |
| `teacherFormProvider` | The words after "on" in those buttons (`'Google Forms'` if the TDSB form is a Google Form) |
| `email` | The footer on every page and the Contact page |
| `instagramUrl` | The footer on every page and the Contact page |
| `exec` | The exec team on About: one `{ name: '…', role: '…' }` per person |
| `schoolCalendarUrl` | Link to the school calendar (late start and assembly days), shown on Become a TA |
| `stats` | Volunteers placed, hours and teachers on Home. The strip stays hidden while all three are 0 |
| `vscCost` | The "Cost" line on Volunteer |
| `showSchoolName` | `false` says "a TDSB high school in Toronto". Set to `true` only after the principal approves naming the school |
| `showRecognition` | Shows the Co-Curricular Record line on About. Set to `true` only once CCR recognition is approved |

**Links not filled in yet:** while a form link, the email or the Instagram link is still a `[PLACEHOLDER]`, the site shows it as greyed-out "coming soon" text instead of a broken link. As soon as you put in the real value, it becomes a normal button or link.

**Logo:** the header shows the text "Second Desk" until a file called `public/logo.svg` exists. Drop the logo in there and it is used automatically.

## Setting up the two forms

Both forms are open Microsoft Forms ("Anyone can respond"), so nobody has to sign in. Make them with a club Microsoft account, not a personal one, so they stay with the club.

**Ready-made forms:** `docs/forms/README.md` has the Copilot-ready text for both forms, plus every question, setting and thank-you message. The questions follow the core pillars: no set minimum, a consistent weekly schedule encouraged, and passionate TAs.

1. Create each form (paste the text into **Draft with Copilot**, or use **Quick import**), then check the questions against `docs/forms/README.md`.
2. Open **⋯ → Settings → Who can fill out this form** and choose **Anyone can respond**.
3. Click **Collect responses**, copy each link, and paste them into `volunteerFormUrl` and `teacherFormUrl` in `src/config.ts`.
4. Test each link in a private window. It should open without asking anyone to sign in.

Because the forms are open, anyone can submit them. The volunteer form asks for a U of T email, and the coordinator checks it during the short chat with each applicant.

**Heads-up for the tracker:** the forms and tracker automation brief (in Drive) assumes Google Forms feeding the Google Sheet tracker. Microsoft Forms saves responses to an Excel file in OneDrive instead, so either copy new responses into the tracker by hand or adjust that brief before handing it to a coding agent.

The wording under each button is in `volunteer.md` and `teachers.md` (`signInNote`) and `contact.md` (`volunteerFormNote`, `teacherFormNote`).

## Extras

- **QR codes for posters and flyers:** `npm run qr` makes SVG and PNG QR codes in `qr-codes/` for every link in `config.ts` that's filled in. Add the site's address to get one for the website too: `npm run qr -- https://xsaiki-design.github.io/Second-Desk/` (`qr-codes/website.svg` is already there).
- **Printing:** any page prints as a clean black-on-white handout, with every FAQ answer showing and link addresses written out. This is handy for the clubs fair table.
- **Sharing preview:** links to the site shared on Instagram, Discord or iMessage show `public/og-image.png` (wordmark and tagline). If the tagline or colours change, run `npm run images` to remake it and the home-screen icon (needs the Playwright browser: `npx playwright install chromium`).
- **404 page, sitemap and robots.txt** are built automatically. The 404 text is in `src/content/not-found.md`.

## Deploying

The site deploys to **GitHub Pages** from the `main` branch using `.github/workflows/deploy.yml`.

One-time setup:

1. Merge this work into `main`.
2. On GitHub, open the repository, go to **Settings → Pages**, and under **Source** choose **GitHub Actions**.
3. The workflow runs on every push to `main` (or by hand from the **Actions** tab). When it finishes, the site is at https://xsaiki-design.github.io/Second-Desk/.
4. Put that URL at the top of this README.

After that, every change pushed to `main` goes live in about a minute.

If the repository is renamed or the site moves to its own domain, change `SITE_URL` and `BASE_PATH` in `.github/workflows/deploy.yml` (for a custom domain, `BASE_PATH` is `/`).

**Vercel instead:** import the repository at vercel.com, keep the detected Astro settings, and set the production branch to `main`. No environment variables are needed there.

## Remaining placeholders

These still need real values before launch. Everything in `[SQUARE BRACKETS]` shows on the site as-is until it is replaced.

| Placeholder | Where to change it | What's needed |
| --- | --- | --- |
| `[VOLUNTEER FORM URL]` | `src/config.ts` → `volunteerFormUrl` | Link to the volunteer Microsoft Form, restricted to UofT (see "Setting up the two forms") |
| `[TEACHER FORM URL]` | `src/config.ts` → `teacherFormUrl` | Link to the teacher request form, made in a TDSB account and restricted to the TDSB |
| `[PLACEMENTS EMAIL]` | `src/config.ts` → `email` | The club's placements email address |
| `[INSTAGRAM URL]` | `src/config.ts` → `instagramUrl` | Full link to the club's Instagram profile |
| `[NAMES AND ROLES]` | `src/config.ts` → `exec` | Exec names and roles (no photos) |
| `[SCHOOL CALENDAR URL]` | `src/config.ts` → `schoolCalendarUrl` | Link to the school calendar, so TAs can plan around late start and assembly days |
| `[CONFIRM: any fee for the Vulnerable Sector Check]` | `src/config.ts` → `vscCost` | Whether the VSC costs volunteers anything |
| School name | `src/config.ts` → `showSchoolName` | The principal's OK to name John Polanyi Collegiate Institute, then set to `true` |
| Co-Curricular Record | `src/config.ts` → `showRecognition` | Confirmation that CCR recognition is approved, then set to `true` |
| Stats | `src/config.ts` → `stats` | Real numbers once volunteers are placed (hidden while all are 0) |
| `logo.svg` (optional) | `public/logo.svg` | The club logo; the text wordmark is used until then |
| Public URL | Top of this README | Fill in once GitHub Pages is switched on |

## How it's built

- [Astro](https://astro.build) with static output and plain CSS (`src/styles/global.css`). No client-side JavaScript.
- Fonts (Domine and Nunito Sans) are Google Fonts, bundled with the site through Fontsource, so visitors' browsers never contact Google.
- `src/layouts/Base.astro` holds the header, nav, footer and skip link. `src/pages/` has one file per page; `src/components/` has the step flow, the do/don't table and the form button.
- `scripts/check-build.mjs` is the acceptance check behind `npm run check`. It builds the site a few times with different settings and puts `config.ts` back afterwards.
