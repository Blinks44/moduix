<script lang="ts">
  import { AccordionItemContent, type AccordionItemContentProps } from '@ark-ui/svelte/accordion';
  import { useCollapsibleContext } from '@ark-ui/svelte/collapsible';
  import { onMount } from 'svelte';
  import { cn } from '@/lib/moduix/cn';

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

  const itemContentClass =
    'overflow-hidden text-base text-muted-foreground data-[state=closed]:data-[orientation=horizontal]:animate-moduix-accordion-closed-horizontal data-[state=closed]:data-[orientation=vertical]:animate-moduix-accordion-closed data-[state=open]:data-[orientation=horizontal]:animate-moduix-accordion-open-horizontal data-[state=open]:data-[orientation=vertical]:animate-moduix-accordion-open motion-reduce:data-[state]:data-[orientation]:animate-none data-[orientation=horizontal]:[&>*]:w-64';
</script>

<AccordionItemContent
  {...props}
  bind:ref
  class={cn(itemContentClass, className)}
  data-slot="accordion-item-content"
/>