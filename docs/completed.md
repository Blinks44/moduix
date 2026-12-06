# Completed Work

Concise record of recently completed milestones, actual verification, and remaining notes.

- **2026-12-05 - Laravel Rust/Go and AdonisJS v7 starter kits + upstream UI jump workarounds (PR #173, `19a1c5d57`; released as `3.4.2` in PR #174, `225f21f18`)**
  - Result: Added `kits/` registry infrastructure (`kits/registry.json`, `scripts/check-kits.mjs`, `.github/workflows/check-kits.yml`), shipped `laravel-rust-react`, `laravel-go-react`, `adonis-react`, and `adonis-vue`, and added temporary workarounds for the Collapsible/Accordion initial open jump and Toast hover-collapse jump across all 8 adapters.
  - Verification: CI Verify and Check Kits workflows passed before merge; packages published as `@moduix/*@3.4.2`.
  - Remaining: File upstream Zag issues for both workarounds; Laravel PHP kits (`laravel-php-react`, `laravel-php-vue`, `laravel-php-svelte`) remain in `.local/starter-kits-plan.md` Phase 3.

- **2026-12-06 - Merged Dependabot security updates (PRs #170, #171, #172)**
  - Result: Squashed and merged transitive lockfile security bumps for `cross-spawn` (`7.1.2`, `5be7e9774`), `terser` (`5.51.4`, `e4e886ea3`), and `minimatch` (`11.0.10`, `d958a1ba5`), clearing all open PRs.
  - Verification: All GitHub Verify and Continuous Releases checks passed on each PR prior to merge.

- **2026-12-06 - Starters subpages, animated home switcher, docs selector sizing, and repo memory setup (`docs/starters-flow`, pending PR)**
  - Result: Split `/docs/starters` into `Overview`, `Vite`, `Laravel`, and `AdonisJS` subpages with flat `size="lg"` `SegmentGroup` selectors (also updated `QuickStartFlow`); replaced the homepage hero framework switcher buttons with `SegmentGroup` + `SegmentGroupIndicator`; added `docs/CONTEXT.md`, `docs/decisions.md`, and `docs/completed.md` and linked them from `AGENTS.md` and `.claude/settings.json`.
  - Verification: `pnpm --filter moduix-docs run build`, Playwright desktop/mobile/dark-mode visual & pagination checks on `/`, `/docs/quick-start`, `/docs/starters`, and `/docs/starters/{vite,laravel,adonis}`, plus root `pnpm run fmt:fix`, `pnpm run lint:check`, and `pnpm run tsc:check` all passed.