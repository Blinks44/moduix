<script lang="ts">
  import {
    CollapsibleContent,
    type CollapsibleContentProps,
    useCollapsibleContext,
  } from '@ark-ui/svelte/collapsible';
  import { onMount } from 'svelte';
  import { cn } from '@/lib/moduix/cn';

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
  class={cn(
    'overflow-hidden text-sm text-muted-foreground data-[state=closed]:animate-moduix-collapsible-closed data-[has-collapsed-size]:data-[state=closed]:animate-moduix-collapsible-closed-partial data-[state=open]:animate-moduix-collapsible-open data-[has-collapsed-size]:data-[state=open]:animate-moduix-collapsible-open-partial motion-reduce:data-[state]:animate-none motion-reduce:data-[has-collapsed-size]:data-[state]:animate-none',
    className,
  )}
  data-slot="collapsible-content"
/>