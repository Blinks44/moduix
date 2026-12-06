---
'@moduix/react': patch
'@moduix/react-tailwind': patch
'@moduix/solid': patch
'@moduix/solid-tailwind': patch
'@moduix/vue': patch
'@moduix/vue-tailwind': patch
'@moduix/svelte': patch
'@moduix/svelte-tailwind': patch
---

Accordion / Collapsible: Remove the redundant mount-time `measureSize()` workaround now that `@zag-js/collapsible` measures panel height before the first close frame paints.