/**
 * Second Desk: builds the Google Forms versions of the two intake forms.
 *
 * The Microsoft Forms versions are the main ones: they require a UTORid or
 * TDSB sign-in. Google Forms can't require those sign-ins, so these versions
 * check the email address format instead, and the club confirms by email.
 *
 * How to run (about 2 minutes):
 *   1. Go to script.google.com, click New project, and paste this whole file in.
 *   2. Optional: paste a Drive folder ID into FOLDER_ID so the forms land there.
 *   3. Choose the function createBothForms at the top and click Run.
 *      Approve the permissions it asks for (Forms and Drive, on your account).
 *   4. Open View > Logs (or Execution log) for each form's share link and edit link.
 * Running it again makes new copies, so run it once.
 */

var FOLDER_ID = ''; // optional: the Drive folder to put the forms in

function createBothForms() {
  var folder = FOLDER_ID ? DriveApp.getFolderById(FOLDER_ID) : null;
  var ta = createTaApplicationForm(folder);
  var teacher = createTeacherRequestForm(folder);
  Logger.log('TA application   share: ' + ta.getPublishedUrl() + '   edit: ' + ta.getEditUrl());
  Logger.log('Teacher request  share: ' + teacher.getPublishedUrl() + '   edit: ' + teacher.getEditUrl());
}

function createTaApplicationForm(folder) {
  var form = FormApp.create("Become a high school TA: Second Desk at U of T");
  form.setDescription("Thanks for your interest in Second Desk! As a high school TA, you'll work alongside a teacher who asked for help, become part of the school's teaching community, and help students learn. It starts with 1 hour a week at the same time each week, and you and your teacher can build from there. This form takes about 5 minutes. No teaching experience needed.\n\nPrivacy: Second Desk at U of T collects this information to match TAs with teachers at our partner TDSB high school and to contact you about your placement. It is seen only by Second Desk's President and Placement Coordinator, and the relevant details (names and schedules) are shared with the matched teacher or TA and the school. We don't share it with anyone else or use it for anything else. We keep it while you're part of the program and delete it within one year after you leave. To see, correct or delete your information, email [PLACEMENTS EMAIL].\n\nOpen to U of T students. Please use your U of T email so we can confirm you're a student.");
  form.setConfirmationMessage("Thanks for applying to Second Desk! We review every application and will be in touch by email to set up a short, friendly chat, then walk you through your Vulnerable Sector Check and orientation. Questions? Email [PLACEMENTS EMAIL].");
  form.setAllowResponseEdits(false);
  form.setProgressBar(false);
  var q0 = form.addTextItem().setTitle("Full name");
  q0.setRequired(true);
  var q1 = form.addTextItem().setTitle("U of T email");
  q1.setValidation(FormApp.createTextValidation().setHelpText("Use your @mail.utoronto.ca or @utoronto.ca address.").requireTextMatchesPattern(".+@(mail\\.)?utoronto\\.ca$").build());
  q1.setHelpText("Use your @mail.utoronto.ca or @utoronto.ca address.");
  q1.setRequired(true);
  var q2 = form.addTextItem().setTitle("Preferred name (if different)");
  q2.setRequired(false);
  var q3 = form.addTextItem().setTitle("Phone number");
  q3.setHelpText("Only used to reach you about your placement.");
  q3.setRequired(false);
  var q4 = form.addTextItem().setTitle("Program and year of study");
  q4.setHelpText("For example: Life Sciences, 2nd year");
  q4.setRequired(true);
  var q5 = form.addMultipleChoiceItem().setTitle("Are you a member of Second Desk?").setChoiceValues(["Yes", "Not yet, but I'll join"]);
  q5.setRequired(true);
  var q6 = form.addMultipleChoiceItem().setTitle("Which day works best for your weekly hour?").setChoiceValues(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]);
  q6.setRequired(true);
  var q7 = form.addMultipleChoiceItem().setTitle("Morning or afternoon?").setChoiceValues(["Morning", "Afternoon", "Either works"]);
  q7.setRequired(true);
  var q8 = form.addParagraphTextItem().setTitle("Any other times you could come in, now or later in the term?");
  q8.setHelpText("The weekly hour is your way in the door, not a cap. Extra visits are always arranged with your teacher.");
  q8.setRequired(false);
  var q9 = form.addCheckboxItem().setTitle("Which subjects are you comfortable helping with?").setChoiceValues(["Math", "Sciences (biology, chemistry, physics)", "English", "French", "Social sciences (history, geography, civics)", "Computer science", "Arts", "Other"]);
  q9.setRequired(true);
  var q10 = form.addParagraphTextItem().setTitle("Do you have any tutoring, teaching or coaching experience, or experience working with teens?");
  q10.setHelpText("Not required at all, but if you have some, we'd love to hear about it!");
  q10.setRequired(false);
  var q11 = form.addParagraphTextItem().setTitle("Why would you like to be a high school TA?");
  q11.setRequired(true);
  var q12 = form.addMultipleChoiceItem().setTitle("Do you already have a Level 3 Vulnerable Sector Check?").setChoiceValues(["Yes, and it's on file with the TDSB", "Yes, but it isn't on file with the TDSB", "No, not yet", "Not sure"]);
  q12.setHelpText("It's required by the TDSB. If you don't have one, we'll walk you through it.");
  q12.setRequired(true);
  var q13 = form.addMultipleChoiceItem().setTitle("Before you start, you'll complete a Level 3 Vulnerable Sector Check, orientation, and an intro session at the school, and sign the code of conduct at orientation. As a TA, you follow the teacher's lead, are never alone with a student, have no personal contact or social media with students, keep student information confidential, and tell the teacher right away if a student says something worrying. Do you agree?").setChoiceValues(["I agree"]);
  q13.setRequired(true);
  var q14 = form.addMultipleChoiceItem().setTitle("Can you commit to your weekly hour at the same time each week?").setChoiceValues(["Yes"]);
  q14.setHelpText("If your schedule changes, just let us know and we'll work it out.");
  q14.setRequired(true);
  var q15 = form.addParagraphTextItem().setTitle("Anything else you'd like us to know?");
  q15.setRequired(false);
  if (folder) DriveApp.getFileById(form.getId()).moveTo(folder);
  return form;
}

function createTeacherRequestForm(folder) {
  var form = FormApp.create("Request a TA: Second Desk at U of T");
  form.setDescription("Thanks for welcoming a Second Desk TA into your classroom! Our TAs are U of T students who want to help your students learn and be part of your school's teaching community. You lead; they work alongside you. Please send one response per class you'd like help in. Every TA completes a Level 3 Vulnerable Sector Check (required by the TDSB), orientation, and an intro session at the school before starting.\n\nPrivacy: Second Desk at U of T collects this information to match TAs with teachers at our partner TDSB high school and to contact you about your placement. It is seen only by Second Desk's President and Placement Coordinator, and the relevant details (names and schedules) are shared with the matched teacher or TA and the school. We don't share it with anyone else or use it for anything else. We keep it while you're part of the program and delete it within one year after you leave. To see, correct or delete your information, email [PLACEMENTS EMAIL].\n\nFor TDSB staff. Please use your TDSB email.");
  form.setConfirmationMessage("Thank you! We've received your request. Once we've matched a TA to your class, we'll introduce you by email before their first visit. Questions? Email [PLACEMENTS EMAIL].");
  form.setAllowResponseEdits(false);
  form.setProgressBar(false);
  var q0 = form.addTextItem().setTitle("Your name");
  q0.setRequired(true);
  var q1 = form.addTextItem().setTitle("Your TDSB email");
  q1.setValidation(FormApp.createTextValidation().setHelpText("Use your @tdsb.on.ca address.").requireTextMatchesPattern(".+@tdsb\\.on\\.ca$").build());
  q1.setHelpText("Use your @tdsb.on.ca address.");
  q1.setRequired(true);
  var q2 = form.addTextItem().setTitle("Course code and name");
  q2.setHelpText("For example: MPM2D, Grade 10 Math");
  q2.setRequired(true);
  var q3 = form.addCheckboxItem().setTitle("Which day(s) does this class run?").setChoiceValues(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]);
  q3.setRequired(true);
  var q4 = form.addMultipleChoiceItem().setTitle("Period").setChoiceValues(["1", "2", "3", "4", "Other"]);
  q4.setRequired(true);
  var q5 = form.addMultipleChoiceItem().setTitle("How many TAs would be helpful in this class?").setChoiceValues(["1", "2", "3", "4 or more"]);
  q5.setRequired(true);
  var q6 = form.addCheckboxItem().setTitle("What would you most like help with?").setChoiceValues(["Work periods", "Helping individual students who are stuck", "Small groups", "Labs", "Review sessions", "Other"]);
  q6.setRequired(true);
  var q7 = form.addTextItem().setTitle("Subject background you'd prefer your TA to have (optional)");
  q7.setRequired(false);
  var q8 = form.addParagraphTextItem().setTitle("Anything your TA should know about this class?");
  q8.setHelpText("For example: what you're working on this term, classroom routines, or how you like TAs to circulate.");
  q8.setRequired(false);
  var q9 = form.addMultipleChoiceItem().setTitle("Beyond their weekly hour, would you welcome your TA dropping in at other times?").setChoiceValues(["Yes, whenever they're free", "Yes, if they check with me first", "Not for now"]);
  q9.setHelpText("TAs arrange any extra visits with you directly.");
  q9.setRequired(true);
  var q10 = form.addTextItem().setTitle("Best way to reach you, for the introduction or if your TA is running late");
  q10.setHelpText("We'll introduce you to your TA by email, with an optional short call.");
  q10.setRequired(false);
  if (folder) DriveApp.getFileById(form.getId()).moveTo(folder);
  return form;
}
