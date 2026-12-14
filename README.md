# Gabrielle Windser Gomez — Cross-Platform Portfolio

A production-ready personal portfolio application for **Gabrielle Windser Asiado Gomez** — Computer Science Student (University of Caloocan City), Full-Stack & Cross-Platform Developer, and Philippine Army Reservist (1301st Infantry Battalion, CAMANAVA — Class Kampilan).

Built from a single **Expo (React Native) + Expo Router + TypeScript** codebase that runs seamlessly on **Web (Static Site Generation)**, **iOS**, and **Android**.

- **Live Web Portfolio:** https://gabgomez21.github.io/Gabrielle-Windser-Gomez-Portfolio/
- **Repository:** https://github.com/GabGomez21/Gabrielle-Windser-Gomez-Portfolio

---

## System Overview & Architecture

The system operates **100% statically and standalone today** with zero database SDKs or backend runtime dependencies, while being architected around a **Repository Pattern** so a real database (PostgreSQL/Supabase, Firebase, or a REST API) can be plugged in later without rewriting a single screen or UI component.

### Key Architectural Highlights
- **Decoupled Data Handler (`services/portfolioHandler.ts`):** All domain access goes through the `PortfolioDataHandler` interface (`getProfile`, `getHighlights`, `getSkills`, `getEducation`, `getExperience`, `getCertifications`, `getProjects`, `getProjectBySlug`, `getProjectSlugs`, `getSocialLinks`).
- **Strict Separation of Concerns:** No screen (`app/*.tsx`) or component (`components/*.tsx`) imports `data/portfolio.ts` directly. UI layers consume data exclusively via `services/portfolioHandler.ts` and `hooks/usePortfolio.ts`.
- **Flicker-Free Static Site Generation (SSG):** `StaticPortfolioHandler` satisfies both the async `Promise`-based repository contract and synchronous initial hydration so `npx expo export --platform web` pre-renders complete HTML, SEO titles, and Open Graph tags with zero blank loading flashes.
- **One-Toggle Future Database Migration:** `services/databaseHandler.stub.ts` ships with a strictly typed `DatabasePortfolioHandler` skeleton ready to activate via `DATA_SOURCE_MODE` in `services/portfolioHandler.ts`.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Expo (React Native) & Expo Router (file-based typed routes) |
| Language | TypeScript (`strict: true`, zero `any`, zero unused locals/params) |
| Styling | NativeWind v4 (Tailwind CSS v3, dark slate palette with emerald & amber accents) |
| Media & Icons | `expo-image`, `@expo/vector-icons` (`Ionicons` & `Feather`) |
| Navigation & SEO | `expo-router`, `expo-router/head`, `expo-linking`, `react-native-safe-area-context` |
| Static Web & CI/CD | Metro Static Output (`output: "static"`), GitHub Actions, GitHub Pages |

---

## Application Routes & Features

- **`/` (Home):** Responsive hero (`flex-col` on mobile, `flex-row` on desktop), nickname badges (`Gab`, `Gabby`, `Windser`, `Ser`), quick highlights strip (BSCS at UCC, Philippine Army Reserve Class Kampilan, TESDA NC II & Data Analytics), core capabilities breakdown, and featured projects grid.
- **`/about` (About & Credentials):** Personal overview card and structured vertical timelines for Education, Military Reserve Service, Campus & Operations Roles (PE & Sports Center Development Office, ACES), Hospitality Work Experience (Hayashi and Bari-Uma), and Certifications & Seminars.
- **`/projects` (Projects Showcase):** Interactive client-side tech-tag filter over portfolio builds.
- **`/projects/[slug]` (Static Project Detail):** Uses `generateStaticParams()` to pre-render an individual static HTML case study page per project, complete with problem statement, architecture, key features, outcome, and cross-platform external `Live Demo` / `GitHub Repository` links.
- **`/contact` (Contact):** Availability overview, Caloocan City location card, and direct contact links using semantic `<Link>` anchors on Web and `expo-linking` on iOS/Android.
- **`/+not-found` (404):** Clean fallback route linking back to `/` (also exported as `404.html` for GitHub Pages).
- **Adaptive Navigation:** Sticky horizontal top bar on desktop/tablet (`md:` and up) and safe-area-aware bottom tab navigation on mobile.

---

## Project Structure

```text
.
├── .github/workflows/
│   └── deploy-pages.yml          # Automated GitHub Pages SSG build & deploy
├── app/
│   ├── _layout.tsx               # Root SafeAreaProvider, StatusBar, adaptive Navbar shell
│   ├── index.tsx                 # Landing page
│   ├── about.tsx                 # About & Credentials timelines
│   ├── contact.tsx               # Direct contact channels
│   ├── +not-found.tsx            # 404 screen
│   └── projects/
│       ├── index.tsx             # Filterable projects grid
│       └── [slug].tsx            # Pre-rendered project case study pages
├── components/
│   ├── Container.tsx             # Max-width responsive wrapper
│   ├── ExternalLink.tsx          # Web <Link> + Native expo-linking handler
│   ├── Navbar.tsx                # Desktop top bar + mobile bottom tab bar
│   ├── ProjectCard.tsx           # Project preview card
│   ├── SectionHeader.tsx         # Consistent section eyebrow/title header
│   └── TimelineCard.tsx          # Vertical timeline item card
├── data/
│   └── portfolio.ts              # Hardcoded static portfolio dataset
├── hooks/
│   └── usePortfolio.ts           # SSG-friendly data hooks wrapping portfolioHandler
├── services/
│   ├── portfolioHandler.ts       # Active StaticPortfolioHandler & DATA_SOURCE_MODE switch
│   └── databaseHandler.stub.ts   # Ready-to-wire DatabasePortfolioHandler skeleton
├── types/
│   └── portfolio.ts              # Shared TypeScript domain & repository interfaces
├── app.json                      # Static Expo configuration
├── app.config.js                 # Dynamic baseUrl wrapper for GitHub Pages subpaths
├── babel.config.js               # Expo + NativeWind v4 Babel preset
├── metro.config.js               # Metro bundler wrapped with withNativeWind
├── tailwind.config.js            # Tailwind v3 + NativeWind preset (`darkMode: "class"`)
└── tsconfig.json                 # Strict TypeScript configuration
```

---

## Local Setup & Verification

```bash
# 1. Install dependencies
npm install

# 2. Strict TypeScript check
npm run typecheck

# 3. Start local web dev server
npm run web

# 4. Run on iOS / Android (Expo Go or emulator/simulator)
npm start

# 5. Export production static web bundle to ./dist
npm run export:web
```

---

## Connecting a Database Later

No files inside `app/` or `components/` need to be modified:

1. Implement your REST API, Supabase, PostgreSQL, or Firebase queries inside `services/databaseHandler.stub.ts` (`DatabasePortfolioHandler`), returning objects matching `types/portfolio.ts`.
2. Add your public environment variables (`EXPO_PUBLIC_API_BASE_URL` and optional `EXPO_PUBLIC_API_KEY`).
3. Change `DATA_SOURCE_MODE` from `"static"` to `"database"` in `services/portfolioHandler.ts`.

---

## Deployment (GitHub Pages)

Every push to `main` triggers `.github/workflows/deploy-pages.yml`, which:
1. Installs dependencies (`npm ci`) and runs `npm run typecheck`.
2. Detects the repository subpath automatically via `EXPO_PUBLIC_BASE_URL` and `app.config.js`.
3. Builds the static HTML/CSS/JS bundle (`npx expo export --platform web --clear`).
4. Adds `dist/.nojekyll` (required so GitHub Pages serves `dist/_expo/` assets) and copies `dist/+not-found.html` to `dist/404.html`.
5. Publishes `dist/` directly to GitHub Pages.
