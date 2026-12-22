# Fortium Group website

Website of **Fortium Group**, a Toronto-based cybersecurity and AI security consulting firm serving small and mid-sized businesses in Canada and the US.

Live at **https://www.fortiumgroup.co**

---

## ⚡ Stack

- **[Astro](https://astro.build/)** — zero-JS-by-default for top SEO/AEO/GEO performance.
- **Pure CSS** with a custom design-token system (no Tailwind dependency).
- **Vanilla JS** for animations (IntersectionObserver, terminal-typing, theme toggle, matrix-glyph counters).
- **GitHub Actions → GitHub Pages** for automated deploys.

---

## 🗂 Project Structure

```
src/
├── components/       # Header, footer, forms, SEO and Insights components
├── layouts/          # BaseLayout.astro
├── pages/            # home, consulting, about, contact, insights, privacy, terms, RSS
├── content/insights/ # Articles (Markdown)
├── data/             # Editable site data (services: consulting.ts)
└── styles/           # global.css, site.css
public/               # robots.txt, llms.txt, humans.txt, images
```

## ✏️ Editing Content

| What | Where |
| --- | --- |
| Services | `src/data/consulting.ts` (keep `public/llms.txt` in step) |
| Publish an article | Add a `.md` file to `src/content/insights/`. Set `draft: true` to hide it. |
| Site name, description, form, flags | `src/config.ts` |
| Legal page settings | `legal` in `src/config.ts` |

---

## 🚀 Local Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production build → ./dist
npm run preview  # preview production build
```

---

## 🌐 Deploying to GitHub Pages

A GitHub Actions workflow (`.github/workflows/deploy.yml`) auto-deploys on every push to `main`.

### Setup (already done — recorded for the next person)

1. Repo pushed to `https://github.com/punitdhub/business-portfolio`.
2. In the repo: **Settings → Pages → Build and deployment → Source** = **GitHub Actions**.
3. Push to `main`; the workflow builds and publishes.
4. Site serves at **https://www.fortiumgroup.co**.

`astro.config.mjs` is configured for the custom domain:

```js
site: 'https://www.fortiumgroup.co',
// no `base` — site is served at the root of the domain
```

The repo's **Settings → Pages → Custom domain** stores `www.fortiumgroup.co` and GitHub enforces HTTPS automatically. Because deploys use the `upload-pages-artifact` + `deploy-pages` Actions pair, GitHub remembers the custom domain in Pages settings; **no `public/CNAME` file is needed**. Do not add one — it will cause the deploy to fight with the Pages-settings value.

---

## 🔧 Maintenance

Renew the `Expires` date in `public/.well-known/security.txt` before it lapses (at least yearly).

---

## 🌍 Custom Domain — www.fortiumgroup.co

The site is live at **https://www.fortiumgroup.co**. For reference, the DNS and repo settings behind that:

1. **DNS at the registrar** — four A records on the apex pointing at GitHub Pages, plus a CNAME on `www` pointing at `punitdhub.github.io`:
   ```
   Type    Host    Value
   A       @       185.199.108.153
   A       @       185.199.109.153
   A       @       185.199.110.153
   A       @       185.199.111.153
   CNAME   www     punitdhub.github.io
   ```
2. **GitHub repo** — **Settings → Pages → Custom domain** is set to `www.fortiumgroup.co`; **Enforce HTTPS** is on.
3. **Repo code** — `astro.config.mjs` has `site: 'https://www.fortiumgroup.co'` with **no** `base`; `src/config.ts` matches (`site.url = 'https://www.fortiumgroup.co'`, `site.base = ''`); there is no `public/CNAME` file (the Pages setting holds the domain, and committing a CNAME file would conflict with the Actions deploy).

### Moving to a different domain later

1. Update DNS at the new registrar to the same A + CNAME shape above.
2. In **Settings → Pages**, change the Custom domain to the new host.
3. In the repo, change `site` in `astro.config.mjs` and `site.url` in `src/config.ts` to the new origin, then push to `main`.

---

## 📐 Design System Reference

| Token | Dark | Light |
|---|---|---|
| `--bg` | `#0B0F19` | `#FFFFFF` |
| `--accent` | `#00E5FF` | `#0891B2` |
| `--accent-2` | `#00FF66` | `#059669` |
| `--text` | `#E6EAF2` | `#0B1220` |

Type scale uses `clamp()` for fluid responsiveness. All motion respects `prefers-reduced-motion`.

---

## 🤖 Search and AI answers

Per-page metadata and JSON-LD, a generated sitemap, `public/robots.txt` (all crawlers allowed) and `public/llms.txt` (plain-text summary of the firm). Keep the description of the firm the same everywhere it appears.

---

## 📝 License

© Fortium Group. All rights reserved.

## Insights: guides, threat briefs and industry insights

All articles live in `src/content/insights/` and are typed by `kind` in the front matter:

| kind | Listed at | Extra rendering |
| --- | --- | --- |
| `guide` (default) | `/insights/` | none |
| `insight` (shown as "Security news") | `/insights/security-news/` (latest 3 also on `/insights/`) | "based on public sources as of" notice, Sources list |
| `threat-brief` | `/insights/threat-briefs/` (latest 3 also on `/insights/`) | Threat brief notice, Sources list |

- `sources` (title + url) is required for `insight` and `threat-brief`; the site renders it, so the body must not repeat it.
- `confirmed: false` adds an "Unconfirmed" notice on the article and a label in lists.
- `draft: true` keeps an article out of the production build; `npm run dev` still shows it with a draft banner.
- `threat-briefs`, `security-news` and `guides` are reserved slugs.
- `threat-brief-cccs-help-desk-vishing-al26-028.md` is a placeholder format sample and stays `draft: true`.
