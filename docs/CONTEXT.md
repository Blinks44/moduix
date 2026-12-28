# Context

## Goal & constraints

- `moduix` is a multi-framework, Ark UI-backed component library shipping CSS Modules and Tailwind CSS v4 packages for React, Solid, Vue, and Svelte, plus shadcn-compatible registries, standalone Vite starters, full-stack overlay kits, and an Rspress docs site (`moduix.dev`).
- Flat public component API across every adapter and registry (`Accordion`, `AccordionItem`, `useAccordion`; no `Component.Part`, `Object.assign`, or duplicate `ComponentRoot` aliases).
- Documentation is maintained in English only (`website/docs/en/`); `website/docs/fr/` and `website/docs/ru/` remain frozen and excluded from builds in `website/rspress.config.ts`. Keep legacy exports in `website/src/components/docs/starters.tsx` intact while frozen files remain in git.
- Full-stack kits under `kits/` are overlay-only and pull UI components from hosted moduix registries via `registryDependencies` instead of duplicating component source.

## State

- `main` ships `@moduix/*@3.4.3` (PRs #175–#176) with Laravel PHP/Rust/Go and AdonisJS v7 starter kits, `Switch` mobile WebKit single-transform animation, `Select` `:has()` perf fix, and docs CSS splitting.
- Branch `chore/deps-and-ark-5-40` (ready for review/PR):
  - Updated workspace minor/patch dependencies (`@ark-ui/*@5.40.3`, `@ark-ui/svelte@5.25.4`, `@tanstack/charts@1.6.1`, `@tanstack/*-table@9.3.8`, `@tanstack/*-virtual`, `@rspress/*@2.2.1`, `lucide-*@1.96.0`, `oxfmt@0.84.0`, `oxlint@1.99.0`, `svelte@5.63.0`, `vite@8.4.6`, `wrangler@4.177.0`, `shadcn@4.24.1`, `playwright@1.66.1`, `typescript@~7.1.2` in React/Solid packages and playgrounds), unpinned Vue language tools (`3.4.5`, `vuejs/language-tools#6240` resolved), updated GitHub Actions (`setup-go@7.1.0`, `changesets/action@2.2.0`, `setup-php@2.41.0`), and upgraded Storybook across all 8 playgrounds to v11 (`11.1.0` / `storybook-solidjs-vite@11.0.3`, migrated Svelte stories from removed `@storybook/addon-svelte-csf` to `@storybook/svelte-vite`, added `vite-plugin-solid` in Solid Storybook `viteFinal`).
  - Resolved all workspace and starter security advisories (`ws`, `parse5`, `postcss-selector-parser`, `semver`) via dependency updates and targeted `pnpm` overrides (`0` vulnerabilities in root workspace and all `starters/*`).
  - Removed Ark/Zag upstream workarounds fixed in `5.40.2`–`5.40.3` / `5.25.3`–`5.25.4` across all 8 adapters: `Toast` hover-collapse `::after` bridge, `AngleSlider`/`RatingGroup` pointer `:focus-visible` handlers, Vue `SegmentGroup` machine wrapper, and Svelte `Editable`/`DatePickerValueText` type shims; re-enabled Vue `SignaturePad` controlled `drawEnd` test.
  - Adopted new Ark/Zag capabilities across all 8 adapters: switched `SliderMarker` active state to `[data-in-range]`, added `[data-invalid]` styling for `RatingGroup` and `SignaturePad`, migrated Svelte `ChartPlot` / stories / snippets off deprecated `{@const}` tags, and added patch changeset `.changeset/ark-5-40-sync-and-invalid-styles.md`.

## Next step

1. Review, commit, and open a PR for `chore/deps-and-ark-5-40` into `main` (which supersedes open Dependabot PRs #177, #179–#182, #184–#187).
2. Evaluate deferred major upgrades separately when ecosystem peers align: `@rstest/*@1.0` (waits for stable `@rsbuild/core@2.4`), `@sveltejs/package@4` (requires TS 7), and `solid-js@2` (waits for `@ark-ui/solid` and `@tanstack/charts` v2 support).

## Open questions

- Decide later whether to delete or reactivate the frozen `website/docs/fr/` and `website/docs/ru/` directories.