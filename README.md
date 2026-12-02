# Pond-Scum.github.io

Official website for Pond Scum.

## Local development

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. The preview rebuilds when you edit `build.mjs`, `src/style.css`, assets, or posts. To add a devlog entry, follow [the post format](posts/README.md).

## GitHub Pages

GitHub Pages serves the root of `main` through **Deploy from a branch**. Run `npm run build:pages` after editing the site, then commit the source and regenerated pages and stylesheet together. To build a standalone copy for local checks, run `npm run build` and use `dist/`.

Keep `CNAME` at the repository root with `pondscum.games` as its only entry. In the repository's **Settings → Pages**, the custom domain should be `pondscum.games`, with **Enforce HTTPS** enabled after GitHub provisions the certificate.

In Cloudflare, the apex `A` records point to GitHub Pages at `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`. The `www` CNAME should point to `pond-scum.github.io` with proxy status **DNS only**.
