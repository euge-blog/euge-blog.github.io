# Eugenio Culurciello Blog

A static Astro blog at <https://euge-blog.github.io/>. The editable posts are in `src/content/posts/` and post images are in `public/assets/`.

## Preview locally

Use Node.js 24 (`nvm use` if you use nvm).

```sh
npm ci
npm run dev
```

To preview the production site with the full-text search index, run `npm run build` followed by `npm run preview`. The generated site goes into `dist/`.

## Add a post

Create a Markdown file in `src/content/posts/`, for example `2026-12-18-example-post.md`.

```markdown
---
title: Example post
date: "2026-12-18"
slug: example-post
description: A short summary for the archive and feed.
---

Start writing here.
```

Astro displays the title from the front matter. The date and slug determine the public URL, such as `/2026/12/18/example-post.html`. Keep those fields when editing a published post so existing links keep working. Put images under `public/assets/` and reference them in Markdown with `/assets/…` URLs.

## Publish on GitHub Pages

In the repository on GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**. The [deployment workflow](.github/workflows/deploy.yml) builds pull requests and publishes every push to `main`. You can also run **Deploy to GitHub Pages** manually from the **Actions** tab.
