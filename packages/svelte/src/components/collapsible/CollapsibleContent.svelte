<script lang="ts">
  import {
    CollapsibleContent,
    type CollapsibleContentProps,
    useCollapsibleContext,
  } from '@ark-ui/svelte/collapsible';
  import { clsx } from 'clsx';
  import { onMount } from 'svelte';
  import styles from './Collapsible.module.css';

  let { class: className, ref = $bindable(null), ...props }: CollapsibleContentProps = $props();
  const collapsible = useCollapsibleContext();

  // Upstream workaround (@zag-js/collapsible): initially open panels keep --height/--width at 0
  // until the first toggle; defer past child onMount so the parent machine has started.
  // Remove once fixed upstream.
  onMount(() => {
    let active = true;
    queueMicrotask(() => {
      if (active && collapsible().open) {
        collapsible().measureSize();
      }
    });
    return () => {
      active = false;
    };
  });
</script>

<CollapsibleContent
  {...props}
  bind:ref
  class={clsx(styles.content, className)}
  data-slot="collapsible-content"
/>