# Context

## Goal & constraints

- `moduix` is a multi-framework, Ark UI-backed component library shipping CSS Modules and Tailwind CSS v4 packages for React, Solid, Vue, and Svelte, plus shadcn-compatible registries, standalone Vite starters, full-stack overlay kits, and an Rspress docs site (`moduix.dev`).
- Flat public component API across every adapter and registry (`Accordion`, `AccordionItem`, `useAccordion`; no `Component.Part`, `Object.assign`, or duplicate `ComponentRoot` aliases).
- Documentation is maintained in English only (`website/docs/en/`); `website/docs/fr/` and `website/docs/ru/` remain frozen and excluded from builds in `website/rspress.config.ts`. Keep legacy exports in `website/src/components/docs/starters.tsx` intact while frozen files remain in git.
- Full-stack kits under `kits/` are overlay-only and pull UI components from hosted moduix registries via `registryDependencies` instead of duplicating component source.

## State

- `main` ships `@moduix/*@3.4.4` (PRs #188, #190) with updated workspace dependencies (`@ark-ui/*@5.40.3`, `@ark-ui/svelte@5.25.4`, Storybook 11 across all 8 playgrounds, unpinned Vue language tools `3.4.5`, removed upstream Ark/Zag workarounds, `SliderMarker` `[data-in-range]`, and `[data-invalid]` styling for `RatingGroup` and `SignaturePad`).
- Branch `chore/deps-starters-and-solid` (ready for review/PR):
  - Updated workspace `solid-js` to `1.9.21` (supersedes Dependabot PR #189).
  - Updated all 8 `starters/*` minor/patch dependencies and lockfiles (`@moduix/*@3.4.4`, `@ark-ui/*@5.40.3`/`5.25.4`, `vite@8.4.6`, `svelte@5.63.0`, `vue@3.5.48`, `solid-js@1.9.21`, `vue-tsc@3.4.5`, Vite plugins, and `@fontsource-variable/noto-sans@5.3.1`; supersedes Dependabot PR #191).

## Next step

1. Review, commit, and open a PR for `chore/deps-starters-and-solid` into `main` (which supersedes open Dependabot PRs #189 and #191).
2. Evaluate deferred major upgrades separately when ecosystem peers align: `@rstest/*@1.0` (waits for stable `@rsbuild/core@2.4`), `@sveltejs/package@4` (requires TS 7), and `solid-js@2` (waits for `@ark-ui/solid` and `@tanstack/charts` v2 support).

## Open questions

- Decide later whether to delete or reactivate the frozen `website/docs/fr/` and `website/docs/ru/` directories.