<script lang="ts">
  import { AccordionItemContent, type AccordionItemContentProps } from '@ark-ui/svelte/accordion';
  import { useCollapsibleContext } from '@ark-ui/svelte/collapsible';
  import { clsx } from 'clsx';
  import { onMount } from 'svelte';
  import styles from './Accordion.module.css';

  let { class: className, ref = $bindable(null), ...props }: AccordionItemContentProps = $props();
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

<AccordionItemContent
  {...props}
  bind:ref
  class={clsx(styles.itemContent, className)}
  data-slot="accordion-item-content"
/>