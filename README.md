# Selected Topics in Scientific Computing — group study book

A single-page study site: the seven phases, the exam-sheet section with its decision procedure, 49 topics with 227 practice questions, the cheat sheet, and 14 audio notes.

## Publish it on GitHub Pages

1. Create a new **public** repository, for example `stsc-book`.
2. Upload everything in this folder so that `index.html` sits at the repository root (drag and drop on the GitHub web page works).
3. Open **Settings → Pages**, set *Source* to **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
4. Wait about a minute; the site appears at `https://<your-username>.github.io/stsc-book/`.

The folder is self-contained: no external requests, no build step. Fonts are in `fonts/`, audio in `audio/`.

## Size

- First load: about 348 KB (HTML 141 KB gzipped + 207 KB of font files). Audio is not downloaded until a play button is pressed: 7.46 MB in total, fetched one file at a time.
- The whole folder is about 7.7 MB.

## Notes

- Dark mode is the moon button in the top bar; it remembers the choice.
- Quizzes are per topic: pick an option and the correct answer and the explanation appear immediately.
- Audio rows load only when you press play, so they cost nothing on a phone's first visit.
