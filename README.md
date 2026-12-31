# Football & Travel Survey

- English: https://stadiumapp.github.io/survey/fans/
- Türkçe: https://stadiumapp.github.io/survey/fans/tr/

The survey is in `fans/`. The old addresses (https://stadiumapp.github.io/survey/ and its `tr/` and `terms/` pages) send people there.

A static page. Answers go to a Google Form; nothing is stored here.

This is the second version: Aziz's list of 27 Dec 2026 less his questions 9, 14, 17 and 18, so 14 questions, at most 12 per person. `path()` in `fans/survey.js` decides who sees what. Under 18s stop after question 1 and nothing is sent. Only people in the UK are offered the draw.

The form was made on 31 Dec 2026 by a script that copied its text from `survey.js`. Its address and entry numbers are `FORM` and `ENTRY` at the top of that file. The first version used an older form, whose answers stay in their own sheet tab.

**Don't change questions, options or sections in the Google Form without changing `survey.js` too.** Google drops answers that don't match the form, and this page can't detect it.

One entry per device: a browser that has sent the survey sees a thank-you page instead. Add `?again` to the address to clear that when testing.

## Prize draw

Dates and wording are in `DRAW` at the top of `survey.js`, and repeated in `terms/`, `tr/terms/`, the meta tags of both `index.html` files and the `share-*-voucher.png` images. The page stops offering the draw by itself at the closing time; the meta tags and share images must be changed by hand.

The form's optional question "Email use" receives any of `Draw`, `Chat` and `App` joined with ` + `. Only rows with `Draw` in it are entries.
