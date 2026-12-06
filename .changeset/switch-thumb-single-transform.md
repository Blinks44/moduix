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

Switch: Animate thumb movement with a single `cqi` transform instead of competing `inset-inline-start` and `translate` transitions to prevent overshoot on mobile WebKit.