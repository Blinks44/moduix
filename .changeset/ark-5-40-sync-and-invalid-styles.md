---
'@moduix/react': patch
'@moduix/react-tailwind': patch
'@moduix/solid': patch
'@moduix/solid-tailwind': patch
'@moduix/svelte': patch
'@moduix/svelte-tailwind': patch
'@moduix/vue': patch
'@moduix/vue-tailwind': patch
---

Upgrade Ark UI peer ranges (`5.40.3`, Svelte `5.25.4`), remove resolved upstream workarounds (`Toast` hover-collapse bridge, `AngleSlider`/`RatingGroup` pointer focus rings, Vue `SegmentGroup` machine wrapper, Svelte `Editable`/`DatePickerValueText` type shims), switch `SliderMarker` active state to `data-in-range`, add `data-invalid` styling to `RatingGroup` and `SignaturePad`, and migrate Svelte `ChartPlot` away from deprecated `{@const}` tags.