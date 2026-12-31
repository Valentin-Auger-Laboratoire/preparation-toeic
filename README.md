# preparation-toeic

A single page that shows how long is left before my TOEIC exam, the deadlines of the mock tests I have to hand in, and a revision plan that adapts to the hours I actually have in a given week.

## What it shows

- The exam date, and a countdown in days that keeps running down to the second.
- The five mock TOEIC deadlines, with the next one highlighted and the days left on each.
- A week-by-week plan from today to the exam. The number of hours per week is set with two buttons and the plan recomputes; the choice is kept in the browser. Weeks that contain a mock test deadline are reserved for the two-hour test.
- The structure of the Listening and Reading test: 200 questions in seven parts, and how they are distributed.

## Running it

Static files. No build step, no dependency, nothing loaded from outside the folder. Serve it and open the page:

    python3 -m http.server 8000

## Changing the date

The exam date is the first line of `app.js`:

    var EXAM = new Date("2027-05-05T14:00:00+02:00");

The mock test deadlines are the array just below it. Nothing else needs to change.

## Notes

The exam date comes from the class timetable, which was still being built when this page was written, so it is worth checking again.

The figures about the test format come from the official documentation of the test.

## Fonts

Source Serif 4 is bundled in `fonts/`, under the SIL Open Font License. See `fonts/OFL.txt`.
