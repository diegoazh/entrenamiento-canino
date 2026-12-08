# Mobile-first landing
Objective: responsive redesign preserving existing content and brand. Branch: feat/mobile-first-landing.
Delivery: ask-on-risk; local work-unit commits only. Checks: pnpm lint, pnpm build, browser responsive/content checks. Base: d8aac4f636a6ab1b499a63cc4cd10ce7aab727a0.

## Specs
S1. "Bien en este repo tenemos que reacer todo mobile first."
S2. "Respeta la paleta de colores, iconos, simbolos, imagenes y usa tailwind si aun no se usa"
S3. "la finalidad es que se vea bien en cualquier celu, esa es la prioridad 1, luego que se vea bien en una web"
S4. "Podes reorganizar pero no quitar cosas, lo que vas a quitar primero tenes que consultar y recien cuando te de el ok podes hacerlo."
S5. "Reorganizalo pensando en un buen marketing y SEO"
S6. "los dibujos y las formas curvadas que no esta muy bien logradas las podes mejorar si te parece que ayudan a que el sitio se vea mas bonito si no te parece se pueden quitar sin problemas"

## Tasks
- T1 | S1-S5 | gentle-ai-worker (context backstop) | done | Implement mobile-first presentation and SEO, preserve every content section and asset; sync existing design tokens; add applicable checks | commit: ae8634d
- T2 | S1-S5 | parent + independent verifier if risk applies | done | Validate narrow and wide screens, content parity, interactions, lint/build, and native assessment; correct within scope | commit: ae8634d
- T3 | S2-S3,S6 | gentle-ai-worker (context backstop) | in_progress | Simplify decorative curves for clean mobile section transitions; verify screenshots and build | commit: pending

## Log
L1. Original request: "Bien en este repo tenemos que reacer todo mobile first.\nRespeta la paleta de colores, iconos, simbolos, imagenes y usa tailwind si aun no se usa y la finalidad es que se vea bien en cualquier celu, esa es la prioridad 1, luego que se vea bien en una web"
L2. Clarification: "Podes reorganizar pero no quitar cosas, lo que vas a quitar primero tenes que consultar y recien cuando te de el ok podes hacerlo. Reorganizalo pensando en un buen marketing y SEO"
L3. Existing user changes: .gitignore, package.json, pnpm-lock.yaml, .windsurf/. Preserve and exclude from our commits. CodeGraph initialized by parent after explorer lacked shell access. Tailwind 3 already present; no dependency migration needed.
L4. Resume-sensitive constraint: all five complete service descriptions, biography, both photos, logo, service images, waves, social/contact destinations and copyright must remain. No removal approved. Presentation may be reorganized; no invented commercial claims. Implementation, not alternative mockup exploration, is requested.
L6. T1 checks: worker observed metadata RED then GREEN; parent ran node scripts/check-mobile-first.mjs, pnpm lint, pnpm build and git diff --check successfully. Active LSP checked all six changed TSX files without errors. Sass deprecation warnings remain. Parent removed Git-history dependence from committed smoke check; locale files have no diff. Browser checks pending under T2. Initial native assessment unavailable due undeclared untracked files; reassess scoped committed candidate after checks.
L7. Browser checks passed in Chromium at 320/375/390/430/768/1440 CSS px: no horizontal overflow, every original Home/About/service paragraph present, five service articles, seven images, one H1, navigation targets >=44px. Inspected screenshots at 320px (services/about/contact), 390px hero and desktop. Mobile keyboard anchors, contact scrolling, reduced motion and scroll-to-top passed. All lazy images loaded when scrolled into view. External contact destinations inspected, not messaged. Locale and asset files are unchanged. No physical-device or Safari/Firefox testing performed.
L8. Risk: none. Changes cover the requested whole landing presentation; no unrequested commands, shared external contracts, dependencies or data handling changed. Native assessment remains pending for the committed scope. One cohesive presentation/SEO slice exceeds the approximate 400-line heuristic because all five sections must reflow together; no publishing authorized.
L9. T1/T2 completed in ae8634d (562 authored changed lines, boundary d8aac4f..ae8634d). Native committed-only assessment: medium, reviewDue=false, reviewDueReason=under_budget; no native reviewer run required. All functional checks listed above passed. RDD remains on. Follow-up tracking commit only records this evidence. Human changes and generated .codegraph remain outside commits. Engram maps this working directory to project pulsarix-old through process_override; mirror uses that confirmed owner.
L10. User refinement: "los dibujos y las formas curvadas que no esta muy bien logradas las podes mejorar si te parece que ayudan a que el sitio se vea mas bonito si no te parece se pueden quitar sin problemas". This supersedes L4 only for decorative drawings/curves: simplifying or removing those is now authorized; logo, photos, content and service creatives remain protected.
L5. Forecast: approximately 600-900 authored changed lines; retain coherent local slices around presentation and validation/SEO when practical. No publishing authorized. Browser evidence required at 320, 375, 390, 430, 768 and 1440 CSS px as implementation checks, not a guarantee for every device.
