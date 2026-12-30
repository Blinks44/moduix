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
- PR #198 also covers Dependabot #193 through #197. Rstest packages move together to 1.0.0, JetBrains Mono to 6.0.1, and both Svelte adapters use @sveltejs/package 4.0.1 with the existing npm layout and registry aliases. Workspace builds use Node 24.22+ on the 24.x line.
- Vue builds now fail on declaration diagnostics. Editable and TimerSegments ship declarations again in both variants.

## Next step

1. Review #198 and merge after CI. Then review the Changesets release PR.
2. Revisit Solid 2 when Ark UI and TanStack Charts support it.

## Open questions

- Decide later whether to delete or reactivate the frozen `website/docs/fr/` and `website/docs/ru/` directories.