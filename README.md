# AETHER

**AETHER** is Abdalla Elboraei’s engineering portfolio — a static React application presenting software systems work, case studies, career chronology, technologies, and resume materials under a cohesive Monolith × Aether visual language.

## Purpose

Communicate how systems are designed, built, and operated: architecture decisions, verified project impact, public engineering activity, and professional availability — not a generic student template.

## Stack

| Layer | Technology |
| --- | --- |
| UI | React 19 |
| Language | TypeScript |
| Build | Vite 8 |
| Styling | Tailwind CSS v4 |
| Motion | Motion |
| 3D | Three.js (Qubiq laboratory, lazy-loaded) |
| Routing | Custom History API routing (clean URLs) |
| Data | TypeScript modules in `src/data/` |
| Deploy | Static production build (`dist/`) |
| Package manager | npm (`package-lock.json`) |

## Architecture

- `src/App.tsx` — History API navigation (`pushState` / `popstate`), legacy hash → clean path migration, document metadata, canonical URLs
- `src/components/multipage/` — shell, navigation, route pages
- `src/components/shared/` — Command Palette, Engineering Observatory hero, MSA ecosystem visualization, GitHub activity, timeline, release notes, architecture explorers, technology constellation
- `src/data/portfolioData.ts` — projects, career, skills (authoritative content)
- `src/data/editorialMeta.ts` — availability, route metadata, GitHub config, release notes
- `src/services/githubClient.ts` — centralized GitHub REST client (`localStorage` + memory cache, `ETag`/`304`, cooldown persistence, factual local fallback)
- `src/services/telemetry.ts` — privacy-conscious local Web Vitals & JS error observer (`VITE_RUM_ENDPOINT` opt-in beacon)
- `src/hooks/useGitHubActivity.ts` — shared subscription hook with stale/partial/fallback state
- `public/resumes/` — Co-op Resume PDF (do not regenerate or optimize)
- `public/_redirects` — Netlify-compatible SPA fallback (`/* → /index.html 200`)
- `public/_headers` — security headers (strict CSP, `nosniff`, COOP) and cache TTL rules
- `public/404.html` & `public/404-redirect.js` — GitHub Pages–style CSP-safe SPA path restore via `sessionStorage`
- `public/robots.txt` & `public/sitemap.xml` — crawler & sitemap guidance (absolute URLs injected when `VITE_SITE_URL` is configured at build time)
- `public/favicon.svg` — site icon

## Routes

Twelve operational clean URL routes:

`/`, `/worlds`, `/worlds/sfu-msa-platform`, `/worlds/track2give`, `/worlds/qubiq`, `/worlds/cyber-seb-shop`, `/worlds/eventforge`, `/technologies`, `/career`, `/command-center`, `/resume`, `/contact`

Legacy hash URLs (for example `/#/work` was never a route; `/#/worlds`, `/#/contact`) are rewritten to the matching clean path on load.

## Development

**Requirements:** Node.js 20+ (verified with Node 22). npm 10+.

```bash
npm install
npm run dev
```

Dev server defaults to `http://localhost:3000`. Vite is configured with `appType: 'spa'`, so direct navigation and refresh of nested paths (for example `/worlds`, `/command-center`) resolve to the application instead of a 404 during local development and `npm run preview`.

No API keys are required. Public GitHub activity uses unauthenticated REST for username `abdullahmohammed1234` configured in `src/data/editorialMeta.ts`.

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Vite development server |
| `npm run build` | Production static build to `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | TypeScript check (`tsc --noEmit`) |
| `npm run clean` | Remove `dist/` |

## Production build

```bash
npm run build
```

| Item | Value |
| --- | --- |
| Build command | `npm run build` |
| Output directory | `dist/` |
| Entry HTML | `dist/index.html` |
| Public assets | Copied from `public/` (includes `resumes/`, `favicon.svg`, `robots.txt`, `_redirects`, `404.html`) |
| Editorial images | Also mirrored to `dist/src/assets/` by the Vite `copy-unbundled-src-assets` plugin |
| Environment variables | None required for runtime |

Vite emits hashed JS/CSS under `dist/assets/`. Lazy route chunks include Command Center, Career, Technologies, Resume, Contact, Case Study, and Three.js (Qubiq).

## Deployment checklist (provider-neutral)

1. Use Node 20+ locally or in CI to run `npm ci` (or `npm install`) and `npm run build`.
2. Publish the **contents** of `dist/` as the site root.
3. **SPA fallback required:** unknown application paths must resolve to `index.html` while real static files continue to resolve normally.
   - **Netlify / compatible hosts:** `dist/_redirects` ships `/* /index.html 200`.
   - **GitHub Pages / hosts without rewrite rules:** `dist/404.html` stores the intended path in `sessionStorage` and redirects to `/`; `App.tsx` restores the path.
   - **Other hosts:** configure an equivalent rewrite or fallback (Azure Static Web Apps, Cloudflare Pages, S3+CloudFront, nginx `try_files`, etc.).
4. Confirm `Content-Type: application/pdf` for `/resumes/Abdalla-Elboraei-Coop-Resume-Nov-2026.pdf`.
5. Confirm `/favicon.svg` and `/robots.txt` are reachable.
6. Confirm editorial images under `/src/assets/...` resolve after deploy.
7. Optional: set a long cache TTL for hashed `/assets/*` files; keep `index.html` short-cache or no-cache.
8. No backend, OAuth, or secrets configuration is required.

Compatible with any static host that can serve SPA fallbacks (GitHub Pages, Netlify, Cloudflare Pages, S3+CloudFront, Azure Static Web Apps, etc.). Do not invent a production domain in documentation.

## Availability

Configured status defaults to **`open`** in `AVAILABILITY_CONFIG` (`src/data/editorialMeta.ts`):

- Short label: **Open to internships & co-op opportunities**
- Supporting copy emphasizes internship/co-op exploration in software engineering, full-stack development, and technology (not unrestricted full-time availability during academic terms)
- `AvailabilityBadge` renders a green (`#3DDC97`) status indicator across Home, Contact, Command Center, Resume, and Footer

## Homepage hero — The Engineering Observatory

`src/components/shared/EngineeringObservatory.tsx` replaces the previous monolith photo hero with a programmatic engineering visualization: floating architectural layers, orbital connections, pointer-responsive parallax (disabled under `prefers-reduced-motion`), and CTAs for Explore My Work / View Resume.

## SFU MSA Modular Digital Ecosystem

`src/components/shared/MsaEcosystemVisualization.tsx` is the primary SFU MSA project visual (Home featured card, Worlds, Case Study lead). It renders eleven labeled application modules around a platform core with accessible UI text. Product screenshots remain in the interface gallery. The Sanctum/RBAC subsystem diagram (`SfuArchitectureDiagram`) remains as complementary technical topology.

## GitHub integration

Command Center and Home render public repositories and public events via the centralized GitHub client (`src/services/githubClient.ts`).

- Strategy: unauthenticated `public-rest-client`
- Client cache: in-memory + `localStorage` (`aether.github.cache.v2:<user>`) with volatility-tiered TTLs (`60m` profile, `30m` repos, `15m` events; `7d` stale retention) and conditional `ETag`/`304` revalidation
- Rate limits (HTTP 403/429) and network failures persist a cooldown timer (`aether.github.cooldown.v2:<user>`) to prevent repeated failed calls and degrade gracefully to [githubFallback.ts](src/data/githubFallback.ts)
- No personal access tokens in frontend code or shippable assets

## Real-user monitoring (RUM)

`src/services/telemetry.ts` observes native browser Core Web Vitals (`LCP`, `INP`, `CLS`, `NAVIGATION`) and runtime JS errors (`error`, `unhandledrejection`) locally in memory (`window.__aetherTelemetry()`). Zero cookies, zero user identifiers, and zero network requests are transmitted unless `VITE_RUM_ENDPOINT` (`https://...`) is explicitly configured at build time.

## Resume assets

| Asset | Path |
| --- | --- |
| Co-op Resume (authoritative PDF) | `public/resumes/Abdalla-Elboraei-Coop-Resume-Nov-2026.pdf` |
| Production copy | `dist/resumes/Abdalla-Elboraei-Coop-Resume-Nov-2026.pdf` |
| Download filename | `Abdalla-Elboraei-Coop-Resume-Nov-2026.pdf` |

Verified SHA-256:

`7b07e137972cbc72d4e0346af4dd3c62dd44d67edac6ee0209df7c2fce635371`

The General Resume is website-native and view-only. Do not modify, compress, or replace the Co-op PDF binary.

## Command Palette

`Ctrl+K` (Windows/Linux) or `Cmd+K` (macOS) opens the global Command Palette for navigation, projects, technologies, documents, and actions. Palette destinations use the same History API navigation as the shell.

## SEO and sharing

- Root `index.html` provides default title, description, Open Graph, Twitter card, theme-color, and favicon.
- `App.tsx` updates `document.title`, meta description, Open Graph/Twitter tags, and a path-based canonical link per client route.
- Social image currently references the editorial hero asset path.
- Clean URLs improve shareability versus hash routes; the app remains a client-rendered SPA without SSR.

## Known limitations

- SPA hosts must configure path fallback to `index.html` (or use the shipped `_redirects` / `404.html` helpers).
- GitHub activity depends on public API availability and unauthenticated rate limits.
- EventForge has no product screenshot gallery (no fabricated assets).
- Contact uses `mailto:` draft opening — it does not claim server-side message delivery.
- This workspace may not include a Git remote; version control setup is operator-dependent.
