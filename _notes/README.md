# Aerie Learning Hub

Run these commands from this folder (`_notes`). First time only: `npm install`.

1. **Write.** Copy `TEMPLATE.md` to `drafts/your-question.md`. The file name becomes the web address.
2. **Look.** `npm run preview`, then open http://localhost:4321/notes/. Refresh after each edit.
3. **Publish.** Move the file from `drafts/` to `posts/`, run `npm run share -- your-question`, then commit and push.
4. **Share.** Once the page is live, post from `kit/your-question/`. It holds text for each platform and image slides.
   For Slack, `npm run share -- your-question --slack` posts it for you. This needs `SLACK_WEBHOOK_URL` in `.env` (see `.env.example`).

To correct a note, edit it in `posts/`, add an `updated:` date, and run `npm run build`.

Pictures go in `../notes/images/` and are written as `![What it shows](../images/name.png)`.

This repository is public. `drafts/`, `kit/` and `.env` are ignored by git, so drafts exist **only on this computer**.
Never put private or client information in `posts/`.

The menu and footer come from the homepage. After changing them in `index.html`, run `npm run build`.
