# Context

## Goal & constraints

- `moduix` is a multi-framework, Ark UI-backed component library shipping CSS Modules and Tailwind CSS v4 packages for React, Solid, Vue, and Svelte, plus shadcn-compatible registries, standalone Vite starters, full-stack overlay kits, and an Rspress docs site (`moduix.dev`).
- Flat public component API across every adapter and registry (`Accordion`, `AccordionItem`, `useAccordion`; no `Component.Part`, `Object.assign`, or duplicate `ComponentRoot` aliases).
- Documentation is maintained in English only (`website/docs/en/`); `website/docs/fr/` and `website/docs/ru/` remain frozen and excluded from builds in `website/rspress.config.ts`. Keep legacy exports in `website/src/components/docs/starters.tsx` intact while frozen files remain in git.
- Full-stack kits under `kits/` are overlay-only and pull UI components from hosted moduix registries via `registryDependencies` instead of duplicating component source.

## State

- `main` ships `@moduix/*@3.4.2` (PR #174) with Laravel Rust/Go and AdonisJS v7 (React/Vue) starter kits, hermetic kit verification (`scripts/check-kits.mjs`, `.github/workflows/check-kits.yml`), and temporary workarounds for two upstream Zag bugs (`Collapsible`/`Accordion` initial open jump and `Toast` hover-collapse jump on removal).
- Open Dependabot security PRs #170 (`cross-spawn`), #171 (`terser`), and #172 (`minimatch`) are merged into `origin/main`.
- Branch `docs/starters-flow` (ready for commit/PR):
  - Split `/docs/starters` into an overview page (`website/docs/en/docs/starters.mdx`) and per-platform subpages (`vite`, `laravel`, `adonis`) under `website/docs/en/docs/starters/`.
  - Switched wide docs `SegmentGroup` selectors (`QuickStartFlow` and starters) from `size="sm"` to `size="lg"`.
  - Replaced the hero framework switcher buttons on the homepage (`website/src/components/home/Home.tsx`) with animated `SegmentGroup` + `SegmentGroupIndicator`.
  - Added repository memory docs (`docs/CONTEXT.md`, `docs/decisions.md`, `docs/completed.md`) and updated `AGENTS.md` and `.claude/settings.json`.
  - Implemented and verified official Laravel PHP Inertia starter kits (`kits/laravel-php-react`, `kits/laravel-php-vue`, `kits/laravel-php-svelte`), wired them into `kits/registry.json`, `scripts/check-kits.mjs`, `.github/workflows/check-kits.yml`, and `/docs/starters/laravel` (with PHP/Rust/Go backend switcher and React/Vue/Svelte framework switcher).
  - Fixed a hosted registry target filename mismatch (`TooltipBody` -> `TooltipPanel`) in `packages/{vue,vue-tailwind,svelte,svelte-tailwind}/registry.json` and rebuilt `website/docs/public/r/`.
  - Fixed `PackageManagerTabs` tab-sync index mismatch on AdonisJS and Laravel PHP starter docs (`website/src/components/docs/starters.tsx`).
  - Fixed `Switch` thumb overshoot on mobile WebKit/Safari by animating a single GPU-composited `transform` (`translateX(0cqi) translateX(0%)` <-> `translateX(100cqi) translateX(-100%)`) on a `container-type: inline-size` track across all 8 adapters, with patch changeset `.changeset/switch-thumb-single-transform.md`.
  - Removed resolved/unneeded Ark UI and Zag workarounds: Vue `NativeSelect` restored to `ArkFieldSelect`, React `TocRootProvider` simplified, Vue `TreeView` `#4181` F2 rename test unskipped, and `Accordion`/`Collapsible` mount `measureSize()` workaround removed across all 8 adapters (`@zag-js/collapsible@1.49.0` already measures synchronously inside `rAF` before first paint).
  - Fixed production interaction lag on `moduix.dev`: lazy-loaded `tailwind-preview.css` on demand, filtered lazy preview CSS (Tailwind + Solid/Vue/Svelte adapters) out of Rspress's global `styles.*.css` cache group (1.42 MB -> 653 KB, 1 `@layer moduix.components` instead of 4), replaced `:global(body):has(.root)` on 404 with `body[data-not-found]`, removed dead `.rp-doc:has(.intro)` rules in `starters.module.css`, and replaced `:has(> .clearTrigger:not([hidden]))` in `Select` across all 8 adapters with `:has(> .clearTrigger)` + `:not([data-placeholder-shown])` (`.changeset/select-avoid-has-hidden.md`).

## Next step

1. Review, commit, and open a PR for `docs/starters-flow` into `main` once approved.
2. File verified upstream Wave 1 issues in `chakra-ui/zag` and `chakra-ui/ark` using the minimal repros in `Blinks44/zag-ark-repros` (7 repros: `toast` hover-collapse, `signature-pad` readOnly, `signature-pad` Vue controlled paths, `angle-slider`/`rating-group` rAF focus-visible, `DatePicker` Field context, Vue `SegmentGroup` props, Svelte `Editable`/`DatePickerValueText` types).

## Open questions

- Remove remaining upstream workarounds (such as `Toast` overlap hover-collapse bridge) once upstream fixes ship in `@zag-js/*` and `@ark-ui/*`.
- Decide later whether to delete or reactivate the frozen `website/docs/fr/` and `website/docs/ru/` directories.