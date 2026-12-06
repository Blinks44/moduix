# Context

## Goal & constraints

- `moduix` is a multi-framework, Ark UI-backed component library shipping CSS Modules and Tailwind CSS v4 packages for React, Solid, Vue, and Svelte, plus shadcn-compatible registries, standalone Vite starters, full-stack overlay kits, and an Rspress docs site (`moduix.dev`).
- Flat public component API across every adapter and registry (`Accordion`, `AccordionItem`, `useAccordion`; no `Component.Part`, `Object.assign`, or duplicate `ComponentRoot` aliases).
- Documentation is maintained in English only (`website/docs/en/`); `website/docs/fr/` and `website/docs/ru/` remain frozen and excluded from builds in `website/rspress.config.ts`. Keep legacy exports in `website/src/components/docs/starters.tsx` intact while frozen files remain in git.
- Full-stack kits under `kits/` are overlay-only and pull UI components from hosted moduix registries via `registryDependencies` instead of duplicating component source.

## State

- `main` ships `@moduix/*@3.4.2` (PR #174) with Laravel Rust/Go and AdonisJS v7 (React/Vue) starter kits, hermetic kit verification (`scripts/check-kits.mjs`, `.github/workflows/check-kits.yml`), and temporary workarounds for two upstream Zag bugs (`Collapsible`/`Accordion` initial open jump and `Toast` hover-collapse jump on removal).
- Open Dependabot security PRs #170 (`cross-spawn`), #171 (`terser`), and #172 (`minimatch`) are merged into `origin/main`.
- Branch `docs/starters-flow` (uncommitted / ready for review):
  - Split `/docs/starters` into an overview page (`website/docs/en/docs/starters.mdx`) and per-platform subpages (`vite`, `laravel`, `adonis`) under `website/docs/en/docs/starters/`.
  - Switched wide docs `SegmentGroup` selectors (`QuickStartFlow` and starters) from `size="sm"` to `size="lg"`.
  - Replaced the hero framework switcher buttons on the homepage (`website/src/components/home/Home.tsx`) with animated `SegmentGroup` + `SegmentGroupIndicator`.
  - Added repository memory docs (`docs/CONTEXT.md`, `docs/decisions.md`, `docs/completed.md`) and updated `AGENTS.md` and `.claude/settings.json`.

## Next step

1. Review and merge `docs/starters-flow` into `main` once approved.
2. File upstream issues in `chakra-ui/zag` with minimal React StackBlitz repros for the two temporary workarounds:
   - `@zag-js/collapsible` unmeasured initial open height jump (`packages/*/src/components/collapsible/*` and `accordion/*`).
   - `@zag-js/toast` hover-collapse jump between `removeDelay` and translate transition end (`packages/*/src/components/toast/*`).
3. Implement Phase 3 of `.local/starter-kits-plan.md`: Laravel PHP starter kits (`laravel-php-react`, `laravel-php-vue`, `laravel-php-svelte`) and add PHP support to `/docs/starters/laravel`.

## Open questions

- Remove the temporary `Collapsible`/`Accordion` and `Toast` workarounds (marked with `TODO` comments in packages) once upstream fixes ship in `@zag-js/*` and `@ark-ui/*`.
- Decide later whether to delete or reactivate the frozen `website/docs/fr/` and `website/docs/ru/` directories.