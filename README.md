# Second Desk at U of T — website

## Core pillar

> **Join Our UofT Volunteer TA Program at John Polanyi!** Open to all UofT students at any point in the semester. Start with a minimum of just one fixed hour a week (one class period) to get your foot in the door and build a connection with a host teacher. From there, the schedule is yours: teachers at John Polanyi welcome extra TA support whenever you're free. Arrange additional classroom sessions directly with your teacher, teach across different subjects, and take the initiative to mentor students in the areas you care about most.

All messaging about the club, including this site, the forms, posters, slides and emails, should start from this idea. Read [docs/core-pillars.md](docs/core-pillars.md) before writing or changing anything. It explains what the pillar means in practice and gives a checklist.

---

A small static website that gets UofT students to apply as volunteers and teachers to request one. Both actions link out to forms that require a sign-in: UTORid for volunteers, a TDSB account for teachers. The site collects no personal data and uses no cookies, analytics or third-party scripts.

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
| `stats` | Volunteers placed, hours and teachers on Home. The strip stays hidden while all three are 0 |
| `vscCost` | The "Cost" line on Volunteer |
| `showSchoolName` | `false` says "a TDSB high school in Toronto". Set to `true` only after the principal approves naming the school |
| `showRecognition` | Shows the Co-Curricular Record line on About. Set to `true` only once CCR recognition is approved |

**Links not filled in yet:** while a form link, the email or the Instagram link is still a `[PLACEHOLDER]`, the site shows it as greyed-out "coming soon" text instead of a broken link. As soon as you put in the real value, it becomes a normal button or link.

**Logo:** the header shows the text "Second Desk" until a file called `public/logo.svg` exists. Drop the logo in there and it is used automatically.

## Setting up the two forms (sign-in required)

**Ready-made forms:** `docs/forms/` has a Word file for each form (upload with Microsoft Forms' **Quick import**) and `docs/forms/README.md` with every question, setting and paste-in text. The summary below explains why each form is set up the way it is.

A public website can't hide a link: anyone can see it. So the sign-in check is a setting on each form, and the site only links to it. Each form must be made **inside the organization it checks for**.

**Volunteer application: UTORid sign-in**

1. Sign in at office.com with a UofT account (UTORid) and open **Forms**. Create the form with the questions from "Second Desk — Intake Forms (Draft)" and the privacy notice.
2. Open **⋯ → Settings → Who can fill out this form** and choose **Only people in my organization can respond**. Anyone opening the link now has to sign in with a UTORid first.
3. Click **Collect responses**, copy the link, and paste it into `volunteerFormUrl` in `src/config.ts`.
4. Test it: open the link in a private window. It should ask for a UofT sign-in, and a personal account should be refused.

**Teacher request: TDSB sign-in**

1. Someone with a TDSB account creates the form in that account: Microsoft Forms (office.com) or, if the board uses it, Google Forms.
2. Restrict it to the TDSB: in Microsoft Forms, **Only people in my organization can respond**; in Google Forms, **Settings → Responses → Restrict to users in TDSB**. If that option is missing, the account can't restrict the form, so ask a staff contact to make it.
3. Paste the link into `teacherFormUrl`, and set `teacherFormProvider` to `'Microsoft Forms'` or `'Google Forms'` to match.
4. Test it in a private window with a non-TDSB account: it should be refused.
5. "People in my organization" may include TDSB students as well as staff, depending on the board's setup. Keep the school and role questions on the form, and review every request before matching.

**Heads-up for the tracker:** the forms and tracker automation brief (in Drive) assumes Google Forms feeding the Google Sheet tracker. Microsoft Forms saves responses to an Excel file in OneDrive instead, so either copy new responses into the tracker by hand or adjust that brief before handing it to a coding agent.

The wording under each button ("sign in with your UTORid / TDSB account") is in `volunteer.md` and `teachers.md` (`signInNote`) and `contact.md` (`volunteerFormNote`, `teacherFormNote`).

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
