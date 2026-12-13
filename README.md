# Md. Amiruzzaman Bin Ali — Portfolio

Personal portfolio website: **Zoho Developer & Backend Engineer**.

🌐 **Live:** https://amiruzzamanmunna.github.io

Built with **Next.js 16**, **TypeScript** and **Tailwind CSS 4**, exported as a static site and hosted free on **GitHub Pages**.

---

## Run it on your computer

Needs Node.js 20.9 or newer.

```bash
npm install      # first time only
npm run dev      # open http://localhost:3000
```

Other commands:

| Command | What it does |
|---|---|
| `npm run build` | Builds the final static site into the `out/` folder |
| `npm run preview` | Serves `out/` locally so you can check the production build |
| `npm run typecheck` | Checks the code for type errors |

## Change the text

**All website text is in one file: [`src/content/site.ts`](src/content/site.ts).**
Edit it, save, commit and push. The live site updates by itself in about a minute.

Common edits in that file:

- **Show your phone / WhatsApp:** set `phone: "+880 1XXXXXXXXX"` (it is `null`, hidden, by default).
- **Contact form straight to your inbox:** go to [web3forms.com](https://web3forms.com), enter your email, copy the access key they email you, and set `web3formsKey: "your-key"` (the key is meant to be public, so it is safe in this file). Alternative: a [Formspree](https://formspree.io) form ID in `formspreeId`. While both are `null`, the form opens the visitor's email app, with "Open in Gmail" and "Copy message" as backups.
- **Link a project:** set that project's `link` to a GitHub or live URL.

## Images

Every image on the site is drawn in code as SVG (no photos, no client data):

| Image | File |
|---|---|
| "MA" monogram / logo | `src/components/illustrations/Monogram.tsx` |
| Hero automation diagram | `src/components/illustrations/AutomationFlow.tsx` |
| Four project covers | `src/components/illustrations/ProjectCovers.tsx` |
| GitHub & LinkedIn icons | `src/components/illustrations/BrandIcons.tsx` |
| Browser tab icon | `src/app/icon.svg` |
| Social share preview (PNG) | `src/app/opengraph-image.tsx` (generated at build time) |
| iPhone home-screen icon (PNG) | `src/app/apple-icon.tsx` (generated at build time) |

Other icons come from [Lucide](https://lucide.dev) (ISC licence). Fonts are Inter and Plus Jakarta Sans from Google Fonts (SIL Open Font Licence).

## Deploy to GitHub Pages (one-time setup)

1. On GitHub, create a **public** repository named exactly **`AmiruzzamanMunna.github.io`**. Leave it empty.
2. Push this project:
   ```bash
   git remote add origin https://github.com/AmiruzzamanMunna/AmiruzzamanMunna.github.io.git
   git push -u origin main
   ```
3. In the repository go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. Open the **Actions** tab. When the "Deploy to GitHub Pages" run turns green, the site is live at https://amiruzzamanmunna.github.io.

After that, every `git push` to `main` rebuilds and republishes the site automatically
(see [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)).

**Safety check:** [`.github/workflows/site-check.yml`](.github/workflows/site-check.yml) runs after every deploy and once a day.
It fails (and GitHub emails you) if the Pages source is no longer **GitHub Actions** or if the live site stops showing the portfolio.
If it ever fails, set the source back to **GitHub Actions** and run "Deploy to GitHub Pages" again from the Actions tab.

## Project structure

```
src/
  app/            page, layout, styles, icons, share image, sitemap, robots, 404
  components/     one file per section (Hero, About, Services, ...)
    illustrations/  hand-drawn SVG images
  content/site.ts ALL website text
.github/workflows/deploy.yml   automatic build + deploy
```
