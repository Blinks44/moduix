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

- `Accordion` / `Collapsible`: measure initially open panel content on mount so the first close animates smoothly from its real size instead of collapsing to `0px` for one frame.
- `Toast`: bridge the vacated front-toast slot while stacked in `overlap` mode so closing the front toast keeps the remaining stack expanded without briefly collapsing and bouncing back.