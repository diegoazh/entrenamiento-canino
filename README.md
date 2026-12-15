# Entrenamiento Canino

Landing page of Ignacio Torres, a professional dog trainer. It presents his training services, a short about section and contact links (WhatsApp, Instagram, Facebook) for prospective clients.

Live site: <https://diegoazh.github.io/entrenamiento-canino/>

## Features

- Single-page layout with Home, Services, About and Contact sections and anchor navigation (`src/App.tsx`).
- Mobile navigation: a menu button toggles the navigation on small screens and closes with `Escape` (`src/sections/Header.tsx`).
- Dark mode: a toggle in the header. It starts from the system preference and stores the choice in `localStorage` (`src/theme.ts`, `src/components/ThemeToggle.tsx`).
- Internationalisation with i18next: the site renders in Spanish by default, and English translations are included. There is no in-page language switcher yet (`src/i18n-next.tsx`, `src/locales/`).

## Tech stack

- React and TypeScript, built with Vite
- Tailwind CSS and Sass
- PrimeReact and PrimeIcons
- i18next with react-i18next
- ESLint

## Running locally

Requirements: Node.js 20 and pnpm. The deploy workflow uses Node 20 and sets up pnpm 8, while `package.json` declares `pnpm@10.6.2` in `packageManager`.

```sh
pnpm install
pnpm run dev
```

Scripts from `package.json`:

| Script | What it runs |
| --- | --- |
| `pnpm run dev` | `vite`, the development server |
| `pnpm run build` | `tsc && vite build`, output in `dist/` |
| `pnpm run lint` | ESLint over `ts` and `tsx` files, failing on any warning |
| `pnpm run preview` | `vite preview`, serves the production build |
| `pnpm run deploy` | `gh-pages -d ./dist`, runs `pnpm run build` first via `predeploy` |

## Deployment

`.github/workflows/deploy-to-gh-pages.yml` deploys to GitHub Pages on every push to `main` (and on manual dispatch). It installs dependencies with `pnpm install`, runs `pnpm run build` and publishes `dist/`. Anything merged into `main` goes live.

## Project structure

```text
src/
  components/   shared components (theme toggle, service description)
  sections/     Header, Home, Training, About, Contact
  locales/      es and en translation files
  assets/       images, logo and SCSS variables
  theme.ts      theme preference helpers
scripts/        Node check scripts for theme, about and mobile-first layout
design/         notes on the existing design system
public/         static files
```

## Licence

MIT, see [LICENSE](LICENSE).
