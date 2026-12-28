<script setup lang="ts">
import type { SignaturePadControlProps } from '@ark-ui/vue/signature-pad';
import { SignaturePadControl as ArkSignaturePadControl } from '@ark-ui/vue/signature-pad';
import type { HTMLAttributes } from 'vue';
import { useAttrs } from 'vue';
import { cn } from '@/lib/moduix/cn';

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ SignaturePadControlProps {
  class?: HTMLAttributes['class'];
}

const { class: className } = defineProps<Props>();
defineSlots<{ default?: () => unknown }>();

const attrs = useAttrs();
</script>

<template>
  <ArkSignaturePadControl
    v-bind="attrs"
    :class="
      cn(
        'h-40 w-full min-w-0 overflow-hidden rounded-md border border-border bg-background shadow-sm transition-[border-color,box-shadow] duration-normal ease-in-out outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring data-disabled:cursor-not-allowed data-invalid:border-destructive data-invalid:focus-visible:border-destructive data-invalid:focus-visible:ring-destructive',
        className,
      )
    "
    data-slot="signature-pad-control"
  >
    <slot />
  </ArkSignaturePadControl>
</template>