# Fiche — lesson plan builder

A small offline web app for Moroccan English teachers: fill a short form and the app writes a
complete lesson plan in the competency-based format (objectives, prerequisites, competencies,
stages with timings that add up to the lesson length, assessment, homework). Every word of the
plan can be edited in place, printed, or exported as a Word file.

- No account, no server, no API key. Plans live in the browser's local storage.
- Installable PWA with a service worker, so it works with the network off.
- English content, interface toggle for Arabic with correct right-to-left.
- Print / PDF and Word export, plus a JSON backup to move plans to a new phone.

## Files

| File | What it is |
| --- | --- |
| `index.html` | the single page: plan list, the form, the plan sheet |
| `styles.css` | layout, phone card view of the stage table, print rules |
| `app.js` | storage, the stage templates, the timing allocator, editing, export |
| `manifest.webmanifest`, `sw.js`, `icon-*.png`, `icon.svg` | installable and offline |

## Notes on the content

The app never invents textbook facts. The book page is an optional field, and the lesson title,
target language, vocabulary and prerequisites are the teacher's own input. Where a field is left
empty the plan asks for it instead of guessing.

Built as a single-page app with no build step. Open `index.html` or the GitHub Pages site.
