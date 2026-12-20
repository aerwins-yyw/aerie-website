# Aerie Learning Hub

The hub lives at https://learn.aerieintelligence.com. Notes are written here; the pages are published from
`site/`, a clone of the separate repo `aerwins-yyw/aerie-learn` (GitHub Pages serves one domain per repo).

Run these commands from this folder (`_notes`). First time only:

    npm install
    git clone https://github.com/aerwins-yyw/aerie-learn.git site

1. **Write.** Copy `TEMPLATE.md` to `drafts/your-question.md`. The file name becomes the web address.
2. **Look.** `npm run preview`, then open http://localhost:4321/. Refresh after each edit.
3. **Publish.** Move the file from `drafts/` to `posts/`, run `npm run share -- your-question`, then `npm run publish`.
   Also commit the Markdown in this repo, so the source is kept.
4. **Share.** Once the page is live, post from `kit/your-question/`. It holds text for each platform and image slides.
   For Slack, `npm run share -- your-question --slack` posts it for you. This needs `SLACK_WEBHOOK_URL` in `.env` (see `.env.example`).

To correct a note, edit it in `posts/`, add an `updated:` date, and run `npm run publish`.

Pictures go in `images/` and are written as `![What it shows](../images/name.png)`.

This repository is public. `drafts/`, `kit/`, `site/` and `.env` are ignored by git, so drafts exist **only on this computer**.
Never put private or client information in `posts/`.

The menu, footer, `styles.css`, `i18n.js` and `script.js` come from the main site's **last commit**, so unfinished
work there never reaches the hub. After committing a change to them, run `npm run publish`.
`assets/notes.css` and `assets/notes.js` style the hub itself.
