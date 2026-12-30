# Context

## Goal & constraints

- `moduix` is a multi-framework, Ark UI-backed component library shipping CSS Modules and Tailwind CSS v4 packages for React, Solid, Vue, and Svelte, plus shadcn-compatible registries, standalone Vite starters, full-stack overlay kits, and an Rspress docs site (`moduix.dev`).
- Flat public component API across every adapter and registry (`Accordion`, `AccordionItem`, `useAccordion`; no `Component.Part`, `Object.assign`, or duplicate `ComponentRoot` aliases).
- Documentation is maintained in English only (`website/docs/en/`); `website/docs/fr/` and `website/docs/ru/` remain frozen and excluded from builds in `website/rspress.config.ts`. Keep legacy exports in `website/src/components/docs/starters.tsx` intact while frozen files remain in git.
- Full-stack kits under `kits/` are overlay-only and pull UI components from hosted moduix registries via `registryDependencies` instead of duplicating component source.

## State

- `main` ships `@moduix/*@3.4.4` (PRs #188, #190) with updated workspace dependencies (`@ark-ui/*@5.40.3`, `@ark-ui/svelte@5.25.4`, Storybook 11 across all 8 playgrounds, unpinned Vue language tools `3.4.5`, removed upstream Ark/Zag workarounds, `SliderMarker` `[data-in-range]`, and `[data-invalid]` styling for `RatingGroup` and `SignaturePad`).
- PR #192 merged the Solid and starter dependency updates into `main`.
- `fix/popup-outline-offset` pins decorative outlines to the panel edge in Popover, Menu, and NavigationMenu across all eight adapters. A patch changeset covers all eight packages.

## Next step

1. Review `fix/popup-outline-offset` for merge into `main`.
2. Evaluate deferred major upgrades separately when ecosystem peers align: `@rstest/*@1.0` (waits for stable `@rsbuild/core@2.4`), `@sveltejs/package@4` (requires TS 7), and `solid-js@2` (waits for `@ark-ui/solid` and `@tanstack/charts` v2 support).

## Open questions

- Decide later whether to delete or reactivate the frozen `website/docs/fr/` and `website/docs/ru/` directories.