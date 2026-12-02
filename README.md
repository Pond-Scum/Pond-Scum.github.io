# Pond-Scum.github.io

Official website for Pond Scum.

## Local development

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. The preview rebuilds when you save a source file. Refresh the browser to see your changes. To add a devlog entry, follow [the post format](posts/README.md).

## Where to edit

React builds the site into ordinary HTML. Each JSX file describes a piece of the page using HTML-like tags. Edit the visible text between tags and use `className` for CSS classes.

| To change | Edit |
| --- | --- |
| Home, About Us, Contact, or Devlog | The matching file in `src/pages/` |
| The studio description shared by Home and About Us | `src/studio.js` |
| The wordmark, menus, or footer | `Header.jsx`, `Navigation.jsx`, or `Footer.jsx` in `src/components/` |
| Fonts, colors, spacing, and mobile styles | `src/style.css` |
| How dropdowns open and close | `assets/navigation.js` |
| Devlog articles | Markdown files in `posts/` |

For a new game page, copy `src/pages/About.jsx` to a file named for the game and edit its content. Import it in `src/render.jsx` and add a route alongside About with the game's URL and title. Add the same title and URL to the `games` list in `src/components/Navigation.jsx`.

## GitHub Pages

GitHub Pages serves the root of `main` through **Deploy from a branch**. Run `npm run build:pages` after editing the site, then commit the source and regenerated pages and stylesheet together. To build a standalone copy for local checks, run `npm run build` and use `dist/`.

Keep `CNAME` at the repository root with `pondscum.games` as its only entry. In the repository's **Settings → Pages**, the custom domain should be `pondscum.games`, with **Enforce HTTPS** enabled after GitHub provisions the certificate.

In Cloudflare, the apex `A` records point to GitHub Pages at `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`. The `www` CNAME should point to `pond-scum.github.io` with proxy status **DNS only**.
