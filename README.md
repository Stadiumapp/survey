# Football & Travel Survey

- English: https://stadiumapp.github.io/survey/
- Türkçe: https://stadiumapp.github.io/survey/tr/

A static page. Answers are sent to the existing Google Form, so they arrive in the same private response sheet; nothing is stored here.

Someone who never wanted to watch a local match, or didn't go, skips the questions about the match.

**Don't change questions, options or sections in the Google Form without changing `survey.js` too.** Google drops answers that don't match the form, and this page can't detect it.

One entry per device: a browser that has sent the survey sees a thank-you page instead. Add `?again` to the address to clear that when testing.

## Prize draw

Dates and wording are in `DRAW` at the top of `survey.js`, and repeated in `terms/`, `tr/terms/`, the meta tags of both `index.html` files and the `share-*-voucher.png` images. The page stops offering the draw by itself at the closing time; the meta tags and share images must be changed by hand.

The form's optional question "Email use" receives any of `Draw`, `Chat` and `App` joined with ` + `. Only rows with `Draw` in it are entries.
