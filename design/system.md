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
`src/sections/*.tsx` uses Tailwind spacing utilities, including `mb-4`, `mb-6`, `mb-8`, `p-24`, `p-28`. No custom spacing scale exists. Images use `border-4 rounded`. Wave pseudo-elements use `border-radius: 100% 50%` in the section modules. These decorations and original images remain part of the brand.

## Shadows
Header logo and navigation use `0.5rem 0.5rem 1rem` with `$brown-dark` (`src/sections/Header.module.scss`). No named shadow scale exists.

## Component rules
Existing sections alternate orange and yellow, separated by waves. Dark footer with warm text. PrimeIcons supply WhatsApp, Instagram, Facebook and scroll-to-top symbols. Tailwind 3 uses its default theme (`tailwind.config.js`).

## Responsive implementation decisions (new, not historical tokens)
Use fluid gutters, bounded reading widths and stacked service articles. Keep Michroma for brand headings; use the declared sans-serif fallback for long reading text. Navigation stays visible, wraps and offers 44px targets without a menu overlay. Use dark-brown text on warm surfaces, visible focus and reduced-motion overrides. Preserve every original localized string and all imagery.
