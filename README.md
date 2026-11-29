# Ονειροπόλος

A small, framework-free Victorian / cosmic-horror newspaper for GitHub Pages. It uses plain HTML, CSS and JavaScript modules; articles are written in Markdown and loaded in the browser. There is no build step, backend, package manager or runtime dependency.

## Publish with GitHub Pages

1. Copy the contents of this folder into the root of your existing `username.github.io` repository, replacing the matching site files.
2. Keep your current GitHub Pages publishing configuration and working deployment workflow unchanged.
3. Commit and push. The existing Pages deployment will publish the updated site.

The site works at a user/organisation Pages root and under a project Pages sub-path (for example, `/my-paper/`). `.nojekyll` is included as a safeguard so Markdown articles and other static files are not processed by Jekyll when branch-based publishing is used.

## Add an article

1. Create a Markdown file in `articles/`, for example `articles/the-iron-door.md`.
2. Add frontmatter at the very top:

```yaml
---
title: The Iron Door
slug: the-iron-door
date: 2026-12-03
category: Antiquarian Notes
author: E. Vale
excerpt: A short introduction that appears on the front page.
cover: ../assets/images/iron-door.jpg
featured: false
---

Your article begins here.

![An iron door beneath an old arch.](../assets/images/iron-door.jpg "The door at Ashcombe Hall.")

## A second heading

Continue writing in Markdown. Images can be placed wherever they belong in the article.
```

3. Add the Markdown file path to `articles/index.json`:

```json
{
  "articles": [
    "articles/the-blackwater-light.md",
    "articles/the-pallid-moon.md",
    "articles/a-catalogue-of-impossible-things.md",
    "articles/the-iron-door.md"
  ]
}
```

4. Commit and push. GitHub Pages will publish the new article with the next site deployment.

### Frontmatter fields

| Field | Required | Purpose |
|---|---:|---|
| `title` | Yes | Article headline |
| `slug` | No | Stable URL fragment; defaults to the filename |
| `date` | Recommended | ISO date (`YYYY-MM-DD`), also used for newest-first sorting |
| `category` | Yes | Creates the category navigation item automatically |
| `author` | No | Byline; defaults to `The Editor` |
| `excerpt` | Recommended | Front-page summary and article deck |
| `cover` | No | Image used on the front page; path is relative to the Markdown file |
| `featured` | No | Set `true` to nominate the lead story |

Use a unique `slug` for every article. If multiple articles are marked `featured`, the newest one is used within the selected category.

## Markdown supported

The built-in lightweight renderer supports paragraphs, headings, **bold**, *italic*, inline code, links, unordered and ordered lists, blockquotes, horizontal rules, fenced code blocks and images.

Use standard Markdown image syntax. The image path is resolved relative to the `.md` file, not relative to `index.html`:

```markdown
![Description of the image](../assets/images/engraving.jpg "Optional caption")
```

A standalone image becomes a responsive editorial figure with a caption. On desktop, article text is set in two newspaper-like columns and figures span both columns; on narrow screens, the text becomes one readable column. Keep image files in the repository (for example under `assets/images/`) so they are published with the site.

## Project structure

```text
.
├── index.html
├── README.md
├── .nojekyll
├── articles/
│   ├── index.json
│   └── *.md
└── assets/
    ├── css/site.css
    ├── js/app.js
    └── images/
```

The browser cannot enumerate files in a GitHub Pages directory, so `articles/index.json` is the small article manifest. It contains paths only; all article metadata and writing remain in Markdown.
