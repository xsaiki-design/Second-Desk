# Second Desk: building the two Microsoft Forms

Two forms, each made **inside the organization it checks for**, so only the right people can open it:

| Form | Made with | Who can open it | Word file for Quick Import |
| --- | --- | --- | --- |
| TA application | A UofT account (UTORid) | U of T students and staff | `volunteer-application-form.docx` |
| Teacher request | A TDSB account | TDSB accounts | `teacher-request-form.docx` |

Each takes about 15 minutes. Do the TA form first.

There's also a **Google Forms version** of both (section 3), built automatically by a script. Google Forms can't require a UTORid or TDSB sign-in, so use it only as a backup or for testing; the Microsoft versions are the ones to link from the website.

Sources: the questions start from "Second Desk — Intake Forms (Draft)" in Drive, updated to the website (1 hour a week, the TA wording), with the chat, code of conduct and intro-call details from the Volunteer Operations Pack and Training Guide. Every question maps to a column in the Placement Tracker.

## 1. Build the TA application form (UofT account)

1. Go to **forms.office.com** and sign in with your UTORid.
2. Choose **Quick import** and upload `volunteer-application-form.docx`. Forms turns it into a draft: the title, 15 questions and their choices. Quick import is a best guess, so compare it against the table below. (No Quick import button? Choose **New Form** and add the questions by hand from the table below.)
3. Click **Review questions**, then go down the table below and for each question:
   - check the type (turn on **Multiple answers** and **Long answer** where it says so),
   - switch on **Required** where it says Yes,
   - for any text in the Subtitle column, open the question's **⋯** menu, choose **Subtitle**, and paste it in.
4. Click under the title and paste the **form description** (below) into the description box.
5. Open **⋯ → Settings**:
   - **Who can fill out this form:** *Only people in my organization can respond*
   - **Record name:** on (it saves the applicant's UofT name and email, so you don't need to ask)
   - **One response per person:** on
   - **Customize thank you message:** paste the thank-you message below
   - **Get email notification of each response:** on
6. Optional look: **Style** (or **Theme**) → custom colour **#1F3A5F** to match the website.
7. Share editing with the exec who handle placements: **⋯ → Collaborate or Duplicate → Get a link to view and edit** (UofT accounts only). Responses live under **Responses → Open in Excel**.
8. Click **Collect responses**, copy the link, and paste it into `volunteerFormUrl` in `src/config.ts`.
9. **Test it:** open the link in a private window. It should ask for a UofT sign-in, and a personal Microsoft account should be refused.

**Form description** (paste into the description under the title):

> Thanks for your interest in Second Desk! As a high school TA, you'll work alongside a teacher who asked for help, become part of the school's teaching community, and help students learn. It starts with 1 hour a week at the same time each week, and you and your teacher can build from there. This form takes about 5 minutes. No teaching experience needed.
>
> Privacy: Second Desk at U of T collects this information to match TAs with teachers at our partner TDSB high school and to contact you about your placement. It is seen only by Second Desk's President and Placement Coordinator, and the relevant details (names and schedules) are shared with the matched teacher or TA and the school. We don't share it with anyone else or use it for anything else. We keep it while you're part of the program and delete it within one year after you leave. To see, correct or delete your information, email [PLACEMENTS EMAIL].

| # | Question | Type | Required | Subtitle (paste in) |
| --- | --- | --- | --- | --- |
| 1 | Full name | Text | Yes |  |
| 2 | Preferred name (if different) | Text |  |  |
| 3 | Phone number | Text |  | Only used to reach you about your placement. |
| 4 | Program and year of study | Text | Yes | For example: Life Sciences, 2nd year |
| 5 | Are you a member of Second Desk? | Choice | Yes |  |
| 6 | Which day works best for your weekly hour? | Choice | Yes |  |
| 7 | Morning or afternoon? | Choice | Yes |  |
| 8 | Any other times you could come in, now or later in the term? | Text (Long answer on) |  | The weekly hour is your way in the door, not a cap. Extra visits are always arranged with your teacher. |
| 9 | Which subjects are you comfortable helping with? | Choice (Multiple answers on) | Yes |  |
| 10 | Do you have any tutoring, teaching or coaching experience, or experience working with… | Text (Long answer on) |  | Not required at all, but if you have some, we'd love to hear about it! |
| 11 | Why would you like to be a high school TA? | Text (Long answer on) | Yes |  |
| 12 | Do you already have a Level 3 Vulnerable Sector Check? | Choice | Yes | It's required by the TDSB. If you don't have one, we'll walk you through it. |
| 13 | Before you start, you'll complete a Level 3 Vulnerable Sector Check, orientation, and… | Choice | Yes |  |
| 14 | Can you commit to your weekly hour at the same time each week? | Choice | Yes | If your schedule changes, just let us know and we'll work it out. |
| 15 | Anything else you'd like us to know? | Text (Long answer on) |  |  |

**Thank-you message** (Settings → Customize thank you message):

> Thanks for applying to Second Desk! We review every application and will be in touch by email to set up a short, friendly chat, then walk you through your Vulnerable Sector Check and orientation. Questions? Email [PLACEMENTS EMAIL].

## 2. Build the teacher request form (TDSB account)

Same steps, signed in with a TDSB account, uploading `teacher-request-form.docx`. Differences:

- **Who can fill out this form:** *Only people in my organization can respond*. If that option is missing, this account can't restrict forms: ask a staff contact at the school to make it instead.
- **One response per person:** **off**. Teachers send one response per class.
- **Record name:** on.
- **Sharing:** a TDSB form can only be shared with other TDSB accounts, so club exec at U of T can't open its responses directly. Whoever owns it copies new requests into the Placement Tracker, or turns on email notifications and forwards them.
- Paste the link into `teacherFormUrl` in `src/config.ts` (`teacherFormProvider` stays `'Microsoft Forms'`).
- **Test it** in a private window with a non-TDSB account: it should be refused. Note that "people in my organization" can include TDSB *students* as well as staff, which is why the form asks for course and period and the club reviews every request before matching.

**Form description** (paste into the description under the title):

> Thanks for welcoming a Second Desk TA into your classroom! Our TAs are U of T students who want to help your students learn and be part of your school's teaching community. You lead; they work alongside you. Please send one response per class you'd like help in. Every TA completes a Level 3 Vulnerable Sector Check (required by the TDSB), orientation, and an intro session at the school before starting.
>
> Privacy: Second Desk at U of T collects this information to match TAs with teachers at our partner TDSB high school and to contact you about your placement. It is seen only by Second Desk's President and Placement Coordinator, and the relevant details (names and schedules) are shared with the matched teacher or TA and the school. We don't share it with anyone else or use it for anything else. We keep it while you're part of the program and delete it within one year after you leave. To see, correct or delete your information, email [PLACEMENTS EMAIL].

| # | Question | Type | Required | Subtitle (paste in) |
| --- | --- | --- | --- | --- |
| 1 | Your name | Text | Yes |  |
| 2 | Your TDSB email | Text | Yes |  |
| 3 | Course code and name | Text | Yes | For example: MPM2D, Grade 10 Math |
| 4 | Which day(s) does this class run? | Choice (Multiple answers on) | Yes |  |
| 5 | Period | Choice | Yes |  |
| 6 | How many TAs would be helpful in this class? | Choice | Yes |  |
| 7 | What would you most like help with? | Choice (Multiple answers on) | Yes |  |
| 8 | Subject background you'd prefer your TA to have (optional) | Text |  |  |
| 9 | Anything your TA should know about this class? | Text (Long answer on) |  | For example: what you're working on this term, classroom routines, or how you like TAs to circulate. |
| 10 | Beyond their weekly hour, would you welcome your TA dropping in at other times? | Choice | Yes | TAs arrange any extra visits with you directly. |
| 11 | Best way to reach you, for the introduction or if your TA is running late | Text |  | We'll introduce you to your TA by email, with an optional short call. |

**Thank-you message** (Settings → Customize thank you message):

> Thank you! We've received your request. Once we've matched a TA to your class, we'll introduce you by email before their first visit. Questions? Email [PLACEMENTS EMAIL].

## 3. Google Forms version (backup)

`google-forms-builder.gs` builds both Google Forms in one go, with every question, required flag, hint, description, privacy notice and thank-you message:

1. Go to **script.google.com** and click **New project**. Delete the sample code and paste in the whole file.
2. Optional: put a Drive folder ID in `FOLDER_ID` (the long code at the end of the folder's link) so both forms land in that folder.
3. Pick `createBothForms` in the function menu and click **Run**. Approve the permissions (Forms and Drive, your own account).
4. Open the **Execution log**: it prints each form's share link and edit link. Run it only once; running again makes new copies.

How it differs from the Microsoft versions:

- **No sign-in check.** Instead, the TA form adds a required **U of T email** question that only accepts `@mail.utoronto.ca` or `@utoronto.ca`, and the teacher form only accepts `@tdsb.on.ca` addresses. Someone could still type a classmate's address, so confirm by replying to that email before placing anyone.
- Responses can go straight into the Placement Tracker: in each form, **Responses → Link to Sheets → Select existing spreadsheet**.

## 4. After both forms are live

- Put both links in `src/config.ts`, run `npm run check`, and push to `main`. The "link coming soon" buttons become real buttons.
- Run `npm run qr` to make QR codes for the poster and flyer.
- The tracker automation brief in Drive assumes Google Forms. Microsoft Forms saves to Excel instead, so for now copy new responses into the Placement Tracker by hand (or adapt that brief later).
- Before naming the school in either form, wait for the principal's OK, same as the website. The privacy notice says "our partner TDSB high school" until then.
