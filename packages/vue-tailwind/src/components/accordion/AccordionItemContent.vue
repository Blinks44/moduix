<script setup lang="ts">
import type { AccordionItemContentProps } from '@ark-ui/vue/accordion';
import { AccordionItemContent as ArkAccordionItemContent } from '@ark-ui/vue/accordion';
import { useCollapsibleContext } from '@ark-ui/vue/collapsible';
import type { HTMLAttributes } from 'vue';
import { onMounted, useAttrs } from 'vue';
import { cn } from '@/lib/moduix/cn';

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ AccordionItemContentProps {
  class?: HTMLAttributes['class'];
}

const { class: className } = defineProps<Props>();
defineSlots<{ default?: () => unknown }>();

const attrs = useAttrs();
const collapsible = useCollapsibleContext();

// Upstream workaround (@zag-js/collapsible): initially open panels keep --height/--width at 0
// until the first toggle, causing a 1-frame collapse on first close. Remove once fixed upstream.
onMounted(() => {
  if (collapsible.value.open) {
    collapsible.value.measureSize();
  }
});

const itemContentClass =
  'overflow-hidden text-base text-muted-foreground data-[state=closed]:data-[orientation=horizontal]:animate-moduix-accordion-closed-horizontal data-[state=closed]:data-[orientation=vertical]:animate-moduix-accordion-closed data-[state=open]:data-[orientation=horizontal]:animate-moduix-accordion-open-horizontal data-[state=open]:data-[orientation=vertical]:animate-moduix-accordion-open motion-reduce:data-[state]:data-[orientation]:animate-none data-[orientation=horizontal]:[&>*]:w-64';
</script>

<template>
  <ArkAccordionItemContent
    v-bind="attrs"
    :class="cn(itemContentClass, className)"
    data-slot="accordion-item-content"
  >
    <slot />
  </ArkAccordionItemContent>
</template>