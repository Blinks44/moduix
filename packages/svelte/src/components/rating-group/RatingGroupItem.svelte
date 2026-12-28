<script lang="ts">
  import { RatingGroupItem, type RatingGroupItemProps } from '@ark-ui/svelte/rating-group';
  import { clsx } from 'clsx';
  import styles from './RatingGroup.module.css';

  let { class: className, ref = $bindable(null), ...props }: RatingGroupItemProps = $props();
</script>

<RatingGroupItem
  {...props}
  bind:ref
  class={clsx(styles.item, className)}
  data-slot="rating-group-item"
/>