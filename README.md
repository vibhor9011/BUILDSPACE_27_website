# BUILDSPACE '27 Website

Official website for BUILDSPACE '27, a student-led technology hackathon by Notion Community, VIT Bhopal.
*Space for Ideas to Take Shape. Think. Create. Build.*

## Run it
Open `index.html` in a browser. No build step or dependencies. Fonts (Space Grotesk, DM Sans) load from Google Fonts, so an internet connection is needed for them.

## Files
| File | Purpose |
|---|---|
| `index.html` | Home page: hero, About, Tracks, Timeline, Prizes, Sponsors, Gallery, FAQs, Contact |
| `events.html` | Events list and event detail pages (uses `#event-id` links) |
| `config.js` | **All editable content and settings** |
| `common.js` | Shared navigation bar, footer and scroll-reveal |
| `script.js` | Countdown, timeline, FAQ accordion, contact form, hero effects |
| `style.css` | All styling and responsive breakpoints |
| `assets/` | Logo crops (`wordmark`, `mark`, `cube`, `logo-full`) and gallery photos, all WebP |

## Edit content (`config.js`)
- `REGISTER_URL`: paste your registration form link. Every Register button uses it.
- `EVENT_DATE`: e.g. `"2027-02-20T10:00:00+05:30"`. While `null`, the countdown shows "Event dates to be announced".
- `TRACKS`, `TIMELINE`, `PRIZES`, `SPECIAL`, `SPONSORS`, `FAQS`, `CONTACTS`, `EMAIL`, `SOCIAL`, `EVENTS`.

Everything currently marked **TBA / placeholder** has not been officially announced. Replace it only with confirmed information.

## Before launch checklist
1. Set `REGISTER_URL`, `EVENT_DATE`, `EMAIL` and the Instagram / LinkedIn links.
2. Replace placeholder tracks, timeline dates, prizes, FAQs and contacts.
3. Add sponsor logos: put images in `assets/` and replace the "Logo placeholder" boxes (see `SPONSORS` in `config.js` and the sponsors block in `script.js`).
4. Replace gallery photos by overwriting `assets/event1.webp` to `event3.webp`, or add more `<img>` tags in the Gallery section of `index.html`.
5. If you have transparent official logo files, overwrite `assets/wordmark.webp` and `assets/mark.webp` (keep the same names).

## Notes
- The contact form opens the visitor's email app addressed to `EMAIL` (no backend). Connect a form service such as Formspree if you want direct submissions.
- Logo images are cropped from the supplied logo poster without redrawing or altering proportions. Do not stretch them.
- Responsive from 320px to 1920px+. The mobile menu appears at 1180px and below.
- Brand colours and fonts are defined as CSS variables at the top of `style.css`.

## Hosting
Upload the whole folder to any static host (GitHub Pages, Netlify, Vercel, or college hosting). No server needed.
