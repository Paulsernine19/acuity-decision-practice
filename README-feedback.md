# Instructor feedback (Google Sheet)

## For instructors

Open the activity once with `?instructor=1` at the end of the link:

https://acuity-decision-practice.netlify.app/?instructor=1

A floating **Instructor Feedback** button appears in the bottom-right corner of every screen (a round speech-bubble button on phones). The comment is sent with:

- the screen
- the patient number
- the case ID and title
- the expected answer

So reviewers don't need to describe where they were. The device remembers instructor mode. To turn it off, open the link with `?instructor=0`. Learners never see the button.

If there is no connection, the comment is saved on the device and sent automatically later.

## Inside Articulate Rise or Storyline

`?instructor=1` cannot be used there. Rise and Storyline serve the uploaded Web Object from a URL
of their own making, with no way to add anything to the end of it, and instructor mode is
remembered per site — so switching it on at the Netlify link, or on a copy of the file, does not
reach the copy Articulate is hosting.

Use the instructor build instead. It is the same activity with the button already switched on:

- `Acuity-WebObject-Instructor-singlefile.zip` — one `index.html`, everything inside it
- `Acuity-WebObject-Instructor.zip` — `index.html` plus an `assets/` folder

Pick whichever matches the learner zip you normally upload, and put it in a **private** copy of the
course for the review round. The learner zips are unchanged: no button, nothing sent.

## Where it goes

The activity currently sends to the same Google Apps Script web app as the CPG course. It adds a row to the "Feedback" tab with these columns:

Received | Instructor | Module | Lesson | Lesson ID | Step | Screen | Type | Comment | Device | Status

In this activity:

- **Module** is always "Acuity Decision Practice".
- **Lesson** is the stage (Practice patient / Final check / Targeted practice).
- **Lesson ID** is the case ID.
- **Step** is the patient number.

Use Data > Create a filter on **Module** to see only this activity.

## Using a separate sheet instead (optional)

1. Create a blank Google Sheet, for example "Acuity Decision Practice feedback".
2. Open Extensions > Apps Script and paste the script below. Click Save.
3. Deploy the script as a web app:
   - Choose Deploy > New deployment > gear icon > Web app.
   - Set Execute as: Me.
   - Set Who has access: Anyone.
   - Click Deploy and authorise it.
4. Copy the Web app URL (it ends in `/exec`).
5. Put the URL in `index.html` (search for `IFB_URL=`).
6. Push the change to GitHub and rebuild the SCORM zip.

```js
const SHEET = 'Feedback';
const HEAD = ['Received','Instructor','Module','Lesson','Lesson ID','Step','Screen','Type','Comment','Device','Status'];

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET);
  if (!sh) {
    sh = ss.insertSheet(SHEET);
    sh.appendRow(HEAD);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEAD.length).setFontWeight('bold');
  }
  const safe = v => { v = String(v == null ? '' : v).slice(0, 5000); return /^[=+\-@]/.test(v) ? "'" + v : v; };
  sh.appendRow([new Date(), safe(d.name), safe(d.module), safe(d.lesson), safe(d.lessonId), safe(d.step),
                safe(d.screen), safe(d.type), safe(d.comment), safe(d.device), '']);
  return ContentService.createTextOutput('ok');
}

function doGet() {
  return ContentService.createTextOutput('Feedback endpoint is running.');
}
```
