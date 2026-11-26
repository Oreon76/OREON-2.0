# OREON 2.0

Premium energy-drink site: five authorial flavors, one current. Built as a cinematic, editorial brand experience with a React Router 7 + Vite frontend.

**Live target:** [https://Oreon76.github.io/OREON-2.0/](https://Oreon76.github.io/OREON-2.0/)

## Stack

- React 19 + React Router 7 (SSR + prerender)
- Vite 7 + TypeScript 5.9
- CSS Modules, custom properties, GSAP + Lenis
- No CSS framework, no state library

## Local development

```bash
npm install
npm run dev
```

- RU: `http://localhost:5173/`
- EN: `http://localhost:5173/en`
- Foundation: `/foundation` and `/en/foundation`

## Build

```bash
npm run typecheck
npm run build
npm run preview
```

`build/client` is the static artifact. `build/server` is only needed for the optional Node server (`npm run start`).

## GitHub Pages deployment

The repository is prepared for a **GitHub Pages project page**, so the app is served from a subpath:

```
https://Oreon76.github.io/OREON-2.0/
```

### One-time setup

1. Create the repository `OREON-2.0` under the `Oreon76` account.
2. Push the `main` branch.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **GitHub Actions**.

The workflow at `.github/workflows/deploy.yml` then builds and deploys on every push to `main`.

### How the base path works

`actions/configure-pages` provides the deploy base path and origin. The workflow passes them to the build:

```yaml
VITE_BASE_PATH: ${{ steps.pages.outputs.base_path }}/
VITE_SITE_URL: ${{ steps.pages.outputs.origin }}${{ steps.pages.outputs.base_path }}
```

- `VITE_BASE_PATH` becomes the Vite base and React Router basename.
- `VITE_SITE_URL` is the full public URL including the base path, used by canonical, hreflang, Open Graph and the sitemap.
- All app-authored asset URLs go through `assetUrl()` in `app/lib/assetUrl.ts`, so the same build works at `/` and at `/OREON-2.0/`.

### Local Pages build

PowerShell:

```powershell
$env:VITE_BASE_PATH='/OREON-2.0/'
$env:VITE_SITE_URL='https://Oreon76.github.io/OREON-2.0'
npm run build
```

Bash:

```bash
VITE_BASE_PATH=/OREON-2.0/ \
VITE_SITE_URL=https://Oreon76.github.io/OREON-2.0 \
npm run build
```

Then serve `build/client` and open `http://localhost:8000/OREON-2.0/`. The folder itself must be mounted at the `/OREON-2.0/` path to emulate GitHub Pages.

`postbuild` writes static `sitemap.xml` and `robots.txt` into `build/client`; the dynamic server routes are kept for local SSR previews but are not used on Pages.

### Custom domain later

1. Add the domain in **Settings → Pages → Custom domain**.
2. Add a `CNAME` file with the domain to `public/`.
3. Re-run the workflow. `configure-pages` will provide the root base path and the custom origin automatically.

## Project notes

- Active flavor drives the accent theme across Hero, Flavors, Effect, Science, Science Behind, Newsletter and the footer.
- `public/404.html` is the branded GitHub Pages fallback.
- SEO env values are documented in `.env.example`.
- Deeper project memory lives in `OREON_PROJECT.md` and the Obsidian vault.
