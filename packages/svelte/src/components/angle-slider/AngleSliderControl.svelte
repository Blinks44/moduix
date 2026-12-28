<script lang="ts">
  import { AngleSliderControl, type AngleSliderControlProps } from '@ark-ui/svelte/angle-slider';
  import { clsx } from 'clsx';
  import styles from './AngleSlider.module.css';

  let { class: className, ref = $bindable(null), ...props }: AngleSliderControlProps = $props();
</script>

<AngleSliderControl
  {...props}
  bind:ref
  class={clsx(styles.control, className)}
  data-slot="angle-slider-control"
/>