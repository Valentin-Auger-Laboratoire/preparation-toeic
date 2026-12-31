# preparation-toeic

Two pages, no build step and no dependency.

**`index.html`** is the countdown. The time left before the exam, ticking every second: months, days, hours, minutes, seconds. The leading units disappear as they run out, so near the end only days, hours, minutes and seconds are left. A button leads to the second page.

**`preparation.html`** holds the rest: the deadlines of the five mock tests with the next one highlighted, a week-by-week revision plan whose number of hours per week can be changed with two buttons, and the structure of the Listening and Reading test.

## Running it

    python3 -m http.server 8000

## Changing the date

The exam date is the first line of both `compte.js` and `plan.js`:

    var EXAM = new Date("2027-05-05T14:00:00+02:00");

The mock test deadlines are the array at the top of `plan.js`.

## Notes

The exam date comes from the class timetable, which was still being built when these pages were written, so it is worth checking again.

The figures about the test format come from the official documentation of the test.

## Opening it without a server

Download the repository as a ZIP, unzip it, and double-click `index.html`. Everything works offline: the three pages, the ticking clock and the plan. No install, no build, no server.
