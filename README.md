# The Book of Knowledge

An interactive atlas of human knowledge: subjects, the great ideas inside them, and the threads that connect ideas across fields.

**Live site:** https://asmim-21.github.io/The-Book-of-Knowledge/

Every page is a plain Markdown file in [`content/`](content/). Add or edit a file, push, and the site rebuilds and redeploys itself.

---

## Quick start

```bash
npm install
npm run dev        # preview at http://localhost:4321, reloads as you edit
npm run build      # build the real site into dist/
npm run preview    # build, then serve dist/ at http://localhost:4322 exactly as it will go live
npm run check      # test the built site for broken links
```

## How the book is organised

The folder structure *is* the book:

```
content/
  philosophy/                 ← a subject (folder)
    index.md                  ← the subject's own page (title, colour, order)
    stoicism.md               ← an idea inside the subject
    plato/                    ← an idea that has concepts inside it…
      index.md                ←   …the idea's own page
      allegory-of-the-cave.md ←   a concept inside the idea
```

- **The file name is the page's name**, used for links and URLs: `stoicism.md` → `/philosophy/stoicism/` and `[[stoicism]]`. Use lowercase letters, numbers and dashes. Names must be unique across the whole book. Name a page after what it is, from its title, not its parent: `electrochemistry.md`, not `ab-electrochem.md`. Only when two pages would share a name, add a word that tells them apart (`galileo-telescope`, `galileo-affair`).
- Subjects are listed alphabetically by title; on the map they sit in `order`. Ideas and concepts follow their own `order` if they have one, otherwise they're alphabetical.

## Writing a page

```markdown
---
title: Stoicism
summary: Live by virtue and reason; control what you can, accept what you can't.
order: 10
---

Stoicism was founded in Athens by **Zeno of Citium** around 300 BCE…

## Key ideas

- The **dichotomy of control** — …

Compare it with [[buddhism]], or link with your own words: [[cbt|modern CBT]].

## Threads

- [[cbt]] — CBT's founders credited the Stoics: judgments, not events, upset us.
- [[buddhism]] — Both teach acceptance of what can't be changed.
```

| Part | What it does |
| --- | --- |
| `title` | Page heading and the star's label on the map. |
| `summary` | One sentence shown under the title, on cards and in the map panel. |
| `order` | *(optional)* Position among its siblings. |
| `color` | *Subjects only:* the subject's colour, e.g. `"#7b4fd6"`. |
| Body | Ordinary Markdown: `##` headings, **bold**, *italic*, lists, tables, quotes, images. Leave it empty and the page shows "still being written". |
| `[[name]]` | Link to any other page by its file name. |
| `## Threads` | Connections drawn on the map. One line each: `- [[other-page]] — why they're connected`. Add a thread on **one** side only; it appears on both pages. |

If a value in the `---` header contains `: ` or starts with a quote, wrap it in double quotes.

**Images:** put the image file next to the Markdown file and use `![Alt text](picture.jpg)`. Use `.png`, `.jpg`, `.gif`, `.webp` or `.avif`; other files in `content/` aren't published, and images can't be loaded from other sites.

**HTML:** pages are Markdown only. `<sub>`, `<sup>` and `<br>` work; any other HTML is shown as plain text. Links can be `http`, `https` or `mailto`.

### Scaffolding

```bash
npm run new -- geography                          # new subject
npm run new -- geography/plate-tectonics          # new idea
npm run new -- geography/plate-tectonics/pangaea  # concept inside an idea
```

When you add a concept to an idea that's a single file, it's moved into a folder for you.

## Checks

`npm run build` writes the site to `dist/`, and `npm run check` then tests every page of the built site for broken links. GitHub runs both before every deploy, so a broken build never goes live.

The build checks the content:

- **Errors** stop the build: a broken `---` header, two pages with the same name, a subject without `index.md` or `color`.
- **Warnings** are reported, and the build still goes ahead: a thread or `[[link]]` to a page that doesn't exist yet, a missing summary, or HTML, links and files that were left out for safety.

## Publishing

Pushing to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and publishes it to GitHub Pages.

One-time setup: on GitHub, open **Settings → Pages**. Under **Build and deployment → Source**, choose **GitHub Actions**.

Site name, tagline, description and URL live in [`site.config.json`](site.config.json).

## Security

Every page has a strict Content Security Policy: scripts, styles, fonts and images load only from the site itself, and none may be written inside the HTML. Put scripts and styles in `site/assets/`. Subject colours come from `colors.css`, which the build writes. To report a problem, see [`SECURITY.md`](SECURITY.md).

## Project layout

| Path | |
| --- | --- |
| `content/` | All the knowledge, as Markdown. **This is the only folder you normally touch.** |
| `site/assets/` | Stylesheet, fonts, favicon, and the map, search (`site.js`), theme and read-aloud (`listen.js`) scripts. |
| `scripts/build.mjs` | Reads `content/`, checks it, writes `dist/`. |
| `scripts/templates.mjs` | HTML for the home page, the full-screen map (`/map/`), article pages and 404. |
| `scripts/markdown.mjs` | Turns Markdown into safe HTML. |
| `scripts/frontmatter.mjs` | Reads the `---` header of a page. |
| `scripts/layout.mjs` | Works out where every star sits on the map, once per build, so the browser only has to draw it. |
| `scripts/check.mjs` | Tests the built site: links, images, anchors, map data, and that nothing breaks the security policy. |
| `scripts/dev.mjs` | Local preview server with live reload (builds into `.preview/`, separate from `dist/`). |
| `scripts/preview.mjs` | Serves the built site as it will go live. |
| `scripts/serve.mjs` | The local web server behind `dev` and `preview`. |
| `scripts/new.mjs` | Page scaffolding. |
