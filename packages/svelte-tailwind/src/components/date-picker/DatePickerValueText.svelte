<script lang="ts">
  import { DatePickerValueText, type DatePickerValueTextProps } from '@ark-ui/svelte/date-picker';
  import { cn } from '@/lib/moduix/cn';

  let { class: className, ref = $bindable(null), ...props }: DatePickerValueTextProps = $props();
</script>

<DatePickerValueText
  {...props}
  bind:ref
  class={cn('min-w-0 overflow-hidden text-ellipsis whitespace-nowrap', className)}
  data-slot="date-picker-value-text"
/>