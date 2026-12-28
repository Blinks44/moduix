<script lang="ts">
  import { RatingGroupItem, type RatingGroupItemProps } from '@ark-ui/svelte/rating-group';
  import { cn } from '@/lib/moduix/cn';

  let { class: className, ref = $bindable(null), ...props }: RatingGroupItemProps = $props();
</script>

<RatingGroupItem
  {...props}
  bind:ref
  class={cn(
    'inline-flex cursor-pointer rounded-sm outline-focus-inset outline-offset-focus-inset outline-transparent focus-visible:outline-focus-inset focus-visible:outline-offset-1 focus-visible:outline-ring data-disabled:cursor-default data-invalid:focus-visible:outline-destructive data-readonly:cursor-default',
    className,
  )}
  data-slot="rating-group-item"
/>