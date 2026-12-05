<script setup lang="ts">
import type { AccordionItemContentProps } from '@ark-ui/vue/accordion';
import { AccordionItemContent as ArkAccordionItemContent } from '@ark-ui/vue/accordion';
import { useCollapsibleContext } from '@ark-ui/vue/collapsible';
import { clsx } from 'clsx';
import type { HTMLAttributes } from 'vue';
import { onMounted, useAttrs } from 'vue';
import styles from './Accordion.module.css';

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
</script>

<template>
  <ArkAccordionItemContent
    v-bind="attrs"
    :class="clsx(styles.itemContent, className)"
    data-slot="accordion-item-content"
  >
    <slot />
  </ArkAccordionItemContent>
</template>