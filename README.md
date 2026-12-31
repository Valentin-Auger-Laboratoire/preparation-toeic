# preparation-toeic

**Live page: https://valentin-auger-laboratoire.github.io/preparation-toeic/**

Six static pages preparing for a TOEIC Listening and Reading test. No build step, no dependency, no tracking. Plain HTML, one small script for the countdown.

## The pages

| File | What it is |
|---|---|
| `index.html` | The countdown. Time left before the exam, ticking every second: months, days, hours, minutes, seconds. Leading units disappear as they run out, so near the end only days, hours, minutes and seconds remain. Below it, the next mock-test deadline. |
| `preparation.html` | The programme. The five mock-test deadlines with the next one highlighted, a week-by-week revision plan whose hours per week can be changed with two buttons, and the structure of the test. |
| `ressources.html` | The scoring scale, the CEFR levels, what happens on exam day, why no past papers exist, and the downloads. |
| `chapitres.html` | The twenty-six chapters of the course book: theme, grammar point and vocabulary set for each. |
| `exercices-partie-5.html` | Thirty sentence-completion questions in the Part 5 format, with an explained answer key. |
| `exercices-les-temps.html` | Twenty sentences on tenses and the causative, with the six questions to ask before answering and a reasoned answer key. |
| `cv.html` | Writing a CV in English: what to leave out, the vocabulary of French qualifications, and action verbs. |

The two exercise sheets print cleanly: `Ctrl+P` puts the answer key on a separate page.

## Changing the exam date

The date appears once in each of two files, on the first line:

    compte.js   var EXAM = new Date("2027-05-05T14:00:00+02:00");
    plan.js     var EXAM = new Date("2027-05-05T14:00:00+02:00");

The mock-test deadlines are the `BLANCS` list just below, in the same two files.

The date comes from a timetable that was still marked as being built, so it is worth confirming before relying on it.

## Running it

    python3 -m http.server 8000

Then open `http://localhost:8000`.

## Opening it without a server

Download the repository as a ZIP, unzip it, and double-click `index.html`. Everything works offline, the countdown included.

## What is not here

No course material is reproduced in this repository: no book, no past paper, no document handed out in class. The pages link to what is public and describe the rest. The exercise sheets were written for this site.
