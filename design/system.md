# Existing design system

Snapshot of existing sources before the mobile-first redesign; not a proposed starter.

## Colors
All values from `src/assets/app-variables.scss`.

| Token | Value | Existing role |
| --- | --- | --- |
| `$orange` | `rgb(243, 166, 8)` | Page / services / contact |
| `$brown-dark` | `rgb(54, 6, 10)` | Text, footer, shadow |
| `$brown` | `rgb(135, 73, 21)` | Available palette |
| `$brown2` | `rgb(124, 84, 60)` | Available palette |
| `$brown-light` | `rgb(158, 100, 38)` | Scroll-to-top |
| `$brown-light2` | `rgb(178, 125, 56)` | Available palette |
| `$brown-light3` | `rgb(228, 169, 98)` | Available palette |
| `$brown-light4` | `rgb(231, 170, 66)` | Footer text / scroll icon |
| `$yellow` | `rgb(250, 196, 56)` | Home / biography |

## Typography
`src/index.scss` declares Michroma, sans-serif; `index.html` loads Michroma. Existing section titles use Tailwind `text-4xl`, navigation `text-2xl`. No custom type-scale tokens exist.

## Spacing and shapes
`src/sections/*.tsx` uses Tailwind spacing utilities, including `mb-4`, `mb-6`, `mb-8`, `p-24`, `p-28`. No custom spacing scale exists. Images use `border-4 rounded`. Historically, wave pseudo-elements used `border-radius: 100% 50%` in the section modules. Waves are no longer used in production; original images remain unchanged.

## Shadows
Header logo and navigation use `0.5rem 0.5rem 1rem` with `$brown-dark` (`src/sections/Header.module.scss`). No named shadow scale exists.

## Component rules
Sections alternate orange and yellow. Historical wave separators have been removed in favor of straight color-block transitions (S6). Dark footer with warm text. PrimeIcons supply WhatsApp, Instagram, Facebook and scroll-to-top symbols. Tailwind 3 uses its default theme (`tailwind.config.js`).

## Current component rules (S1–S5, S7 revision)
- One centered 48rem canvas, including gutters; hero, programs and biography remain a single reading flow at every breakpoint. Body copy is bounded at 68ch.
- Michroma is reserved for the hero identity and title. H1 scales from 22px on the narrowest phones to 48px (wide Michroma words remain intact); readable sans-serif section/program headings and 17px body text establish the remaining hierarchy.
- Hero order: name, title, original lead and compact actions in a bounded yellow panel; remaining original introduction follows on white within the same section. No paired text columns or hidden copy.
- Header uses a 64–80px original logo beside right-aligned wrapping text navigation, with bounded navigation width on phones and no shadows or button-cell grid.
- Each program has one white panel with a warm border, 12px radius, small decorative ordinal, heading, centered uncropped artwork capped at 320px, complete description and contact action. Use 24/32px internal rhythm and 32px between panels; never cards per paragraph or desktop image/text slabs.
- Only leading green check markers become semantic list items with brown PrimeIcons checks. All following prose and unrelated emojis remain unchanged.
- Actions are inline-flex, content-sized (primary minimum 160px), at least 44px tall, with a 6px radius. No detached arrows or full-width underlines. Contact retains all original social icons and destinations in a wrapping group.
- White is reused from the original PrimeReact service-card baseline and service artwork backgrounds (parent-provided provenance), not introduced as a historical palette token. The current choice is white page/services/biography surfaces, bounded brand-yellow hero and dark-brown contact/footer with yellow actions. Existing warm token values and imagery remain unchanged. Biography photos have thin warm frames. No new accent hues, waves or decorative curves (S6); focus-visible and reduced-motion rules remain.
## Biography formation list (S2–S4, S10)
- Keep biography introduction and closing as prose, with the original nine specialties in one compact semantic list under the h3 “Formación y especialidades”. Preserve every word, order and both photographs; no collapsed content or desktop columns.
- Use small warm native bullets via `--muted`, inherited text color and `--border` separators. List rhythm is 8px between items, separate from the roomier prose rhythm; both themes use the existing semantic palette.

## Phone navigation and theme (S2–S3, S8–S9)
- `src/sections/Header.tsx` and `Header.module.scss`: below 768px, logo, theme control and hamburger share one row. The four existing links expand in flow, vertically; closed navigation uses display:none to remove tab stops. Section selection and Escape close it (Escape restores toggle focus); crossing the tablet breakpoint resets mobile state. At 768px and above navigation stays horizontal and visible, with no hamburger. DOM and focus order agree: logo, theme, menu toggle where visible, links.
- `src/components/ThemeToggle.tsx`, `src/theme.ts`, `index.html`: system-default theme until an explicit valid light/dark choice is saved under `entrenamiento-canino.theme`. Storage denial never prevents session switching. OS changes are followed without a manual override. The early initializer sets data-theme and color-scheme before styles render; `scripts/check-theme.mjs` checks parity with the runtime resolver.
- Semantic CSS tokens in `src/index.scss`: surface/card (white → #1c1715/#29211e), ink (#36060a → #f8efe4), muted (#874915 → #e4a962), border (#e4a962 → #876343), hero (#fac438 → #3b2b19), action/action-ink (brown/yellow → yellow/brown), footer (#36060a → #211816), footer-ink (#e7aa42 → #f8efe4), brand-plate (transparent → #fff8eb), focus (currentColor → yellow). Section modules consume these tokens; warm accents remain unchanged. Artwork is never inverted. The original black logo sits on a small light plate in dark mode. Controls have 44px minimum targets and visible keyboard focus.
- Parent Ego review is required at 320/375/390/430/768/1440px; structural checks are not visual acceptance.
