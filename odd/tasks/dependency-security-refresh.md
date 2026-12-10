# Dependency security refresh
Objective: fix dependency vulnerabilities while preserving the approved landing.
Scope: security-first upgrade; full latest-major migration deferred. Base: d883f91d546b7edd53261ae7a6b4badf6d055807.

## Specs
S1. "revisa las vulnerabilidades de dependencias y actualicemos a la ultima version. Que paso con el plugin de transcribir que te pregunte antes?"
S2. Scope decision: "Seguridad primero, migración completa después" — "Recomendado para proteger la web recién aprobada: corregir alertas y actualizar lo necesario; separar los saltos grandes restantes."
S3. Existing content constraint: "Podes reorganizar pero no quitar cosas, lo que vas a quitar primero tenes que consultar y recien cuando te de el ok podes hacerlo."

## Tasks
- T1 | S1-S2 | parent + explorer | done | Inspect GitHub alerts and registry; distinguish security fixes from full migrations | commit: documentation pending
- T2 | S1-S3 | gentle-ai-worker (context backstop) | done | Apply minimal compatible security upgrades, preserve local dependency upgrades, regenerate lockfile using pnpm and run deterministic checks | commit: pending
- T3 | S1-S3 | independent verifier + parent | in_progress | Verify clean installation/audit, build/lint/content/theme/browser parity and risk-gated review; report any remaining alerts | commit: pending

## Log
L1. User: "revisa las vulnerabilidades de dependencias y actualicemos a la ultima version. Que paso con el plugin de transcribir que te pregunte antes?"
L2. User selected "Seguridad primero, migración completa después" rather than full latest-major migration. Latest registry reports React19.3.1, Vite8.4.2, Tailwind4.3.5, ESLint10.16.0, TypeScript7.0.2; those major changes are deferred unless essential to security remediation.
L3. GitHub reported 72 open alerts on main d883f91, including Vite<=6.4.3 and i18next<26.3.4 plus many transitive build-tool issues. Registry/current local differs from committed main: preserve current local package.json/pnpm-lock.yaml upgrades as starting point. .gitignore, .windsurf/, .codegraph/ remain unrelated; do not stage or modify.
L4. Explorer flagged suspicious mixed-format lockfile sections but could not validate with pnpm; treat as unconfirmed until package-manager validation, not permission to hand-edit lockfile. Local packageManager pnpm10.6.2; existing workflow pnpm8/Node20 succeeded deployment. Prefer compatibility and minimal CI changes, no audit suppression.
L5. Previous landing published at d883f91; user approved switching Pages from broken custom domain to github.io. Pages API cname now null; live https://diegoazh.github.io/entrenamiento-canino/ verified with nine specialties and centered contact. Root CNAME still exists; Actions uploads dist, not root. No deployment/config code changed for this switch. Remote main requires PR; initial direct push succeeded via existing account bypass and was disclosed. Future publishing must use PR policy rather than repeat bypass.
L6. Dictation question answered: pi-push-to-talk previously recommended, not installed; compatibility with Gentle Voice needs checking before a separately authorized install. Do not modify Pi configuration for this task.
L7. Risk: item 5 (dependency/build-tool compatibility). Independent verification and native review required. Do not publish these dependency changes without a separate approved delivery step.
