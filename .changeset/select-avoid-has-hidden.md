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

Select: Replace the `:has(> .clearTrigger:not([hidden]))` selector with `:has(> .clearTrigger)` paired with `:not([data-placeholder-shown])` on the trigger so toggling `[hidden]` on other elements does not trigger document-wide style invalidation.