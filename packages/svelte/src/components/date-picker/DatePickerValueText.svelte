<script lang="ts">
  import { DatePickerValueText, type DatePickerValueTextProps } from '@ark-ui/svelte/date-picker';
  import { clsx } from 'clsx';
  import styles from './DatePicker.module.css';

  let { class: className, ref = $bindable(null), ...props }: DatePickerValueTextProps = $props();
</script>

<DatePickerValueText
  {...props}
  bind:ref
  class={clsx(styles.valueText, className)}
  data-slot="date-picker-value-text"
/>