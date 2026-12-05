// Second Desk site settings.
// Change a value here and every page that uses it updates on the next build.
// Values in [SQUARE BRACKETS] are placeholders the club still needs to fill in
// (the README lists all of them).

export const config = {
  /** Shown in the footer and the browser tab. */
  clubName: 'Second Desk at U of T',

  /**
   * Volunteer application form. Made in Microsoft Forms with a club account and
   * set to "Anyone can respond" (no sign-in). It asks for a U of T email (see README).
   */
  volunteerFormUrl: '[VOLUNTEER FORM URL]',
  /** Used in the button label: "Apply now on Microsoft Forms". */
  volunteerFormProvider: 'Microsoft Forms',

  /**
   * Teacher request form. Made in Microsoft Forms with a club account and set to
   * "Anyone can respond" (no sign-in). It asks for a TDSB email (see README).
   */
  teacherFormUrl: '[TEACHER FORM URL]',
  /** Used in the button label. Change to 'Google Forms' if the TDSB form is a Google Form. */
  teacherFormProvider: 'Microsoft Forms',

  /** Club email address (no "mailto:", just the address). */
  email: '[PLACEMENTS EMAIL]',

  /** Full Instagram profile link, e.g. https://www.instagram.com/yourhandle/ */
  instagramUrl: '[INSTAGRAM URL]',

  /**
   * The school's calendar (late start days, assembly days and so on), so TAs
   * can plan around them. Shown on the Become a TA page.
   */
  schoolCalendarUrl: '[SCHOOL CALENDAR URL]',

  /** Exec team: names and roles only. Add one line per person. */
  exec: [
    { name: '[NAMES AND ROLES]', role: '' },
  ] as { name: string; role: string }[],

  /** Home page stats. The strip is hidden while all three are 0. */
  stats: {
    volunteersPlaced: 0,
    hours: 0,
    teachers: 0,
  },

  /** Shown on the volunteer page. Replace once the club knows the answer. */
  vscCost: '[CONFIRM: any fee for the Vulnerable Sector Check]',

  /**
   * Name the partner school only after the principal approves.
   * false: pages say "a TDSB high school in Toronto".
   * true:  pages say "John Polanyi Collegiate Institute, a TDSB high school in Toronto".
   */
  showSchoolName: false,

  /** Show the Co-Curricular Record line on the About page (only once approved). */
  showRecognition: false,
};

export const schoolName = 'John Polanyi Collegiate Institute';
/** Short form used in a sentence, e.g. "a classroom at John Polanyi". */
export const schoolShortName = 'John Polanyi';
export const schoolDescription = 'a TDSB high school in Toronto';
