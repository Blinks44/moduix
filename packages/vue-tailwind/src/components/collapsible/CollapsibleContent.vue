<script setup lang="ts">
import type { CollapsibleContentProps } from '@ark-ui/vue/collapsible';
import {
  CollapsibleContent as ArkCollapsibleContent,
  useCollapsibleContext,
} from '@ark-ui/vue/collapsible';
import type { HTMLAttributes } from 'vue';
import { onMounted, useAttrs } from 'vue';
import { cn } from '@/lib/moduix/cn';

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ CollapsibleContentProps {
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
  <ArkCollapsibleContent
    v-bind="attrs"
    :class="
      cn(
        'overflow-hidden text-sm text-muted-foreground data-[state=closed]:animate-moduix-collapsible-closed data-[has-collapsed-size]:data-[state=closed]:animate-moduix-collapsible-closed-partial data-[state=open]:animate-moduix-collapsible-open data-[has-collapsed-size]:data-[state=open]:animate-moduix-collapsible-open-partial motion-reduce:data-[state]:animate-none motion-reduce:data-[has-collapsed-size]:data-[state]:animate-none',
        className,
      )
    "
    data-slot="collapsible-content"
  >
    <slot />
  </ArkCollapsibleContent>
</template>