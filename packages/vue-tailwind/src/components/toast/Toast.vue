<script setup lang="ts">
import type { ToastRootProps } from '@ark-ui/vue/toast';
import { ToastRoot as ArkToastRoot } from '@ark-ui/vue/toast';
import type { HTMLAttributes } from 'vue';
import { useAttrs } from 'vue';
import { cn } from '@/lib/moduix/cn';

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ToastRootProps {
  asChild?: boolean;
  class?: HTMLAttributes['class'];
}

const { asChild = false, class: className } = defineProps<Props>();
defineSlots<{ default?: () => unknown }>();

const attrs = useAttrs();
const toastClasses = [
  '[z-index:var(--z-index)] grid [height:var(--height)] w-80 max-w-[calc(100vw-var(--moduix-spacing-4)*2)] [translate:var(--x)_var(--y)] [scale:var(--scale)] items-start gap-1 rounded-lg border border-border bg-card bg-clip-padding p-4 text-card-foreground [opacity:var(--opacity)] shadow-lg',
  'transition-[translate,scale,opacity,height] duration-slow ease-toast-in [will-change:translate,opacity,scale]',
  'has-[[data-slot=toast-close-trigger]]:pe-[calc(var(--moduix-spacing-4)+var(--moduix-spacing-7))]',
  // Upstream workaround (@zag-js/toast): bridge the vacated slot while the next stacked toast
  // slides into position so pointerleave does not collapse the stack mid-dismissal.
  // Remove once fixed upstream.
  "data-[stack]:data-[first]:after:absolute data-[stack]:data-[first]:after:inset-x-0 data-[stack]:data-[first]:after:h-[calc(var(--first-height)+var(--gap))] data-[stack]:data-[first]:after:content-[''] data-[stack]:data-[first]:data-[side=bottom]:after:top-full data-[stack]:data-[first]:data-[side=top]:after:bottom-full",
  'data-[state=closed]:[transition:translate_var(--moduix-duration-slow)_var(--moduix-ease-toast-out),scale_var(--moduix-duration-slow)_var(--moduix-ease-toast-out),opacity_var(--moduix-duration-normal)_var(--moduix-ease-toast-out)]',
  'data-[type=info]:border-info/34 data-[type=info]:bg-[color-mix(in_oklab,var(--color-info)_10%,var(--color-background))] data-[type=info]:text-foreground data-[type=info]:[--_toast-hover:color-mix(in_oklab,var(--color-info)_16%,transparent)]',
  'data-[type=success]:border-success/34 data-[type=success]:bg-[color-mix(in_oklab,var(--color-success)_10%,var(--color-background))] data-[type=success]:text-foreground data-[type=success]:[--_toast-hover:color-mix(in_oklab,var(--color-success)_16%,transparent)]',
  'data-[type=warning]:border-warning/38 data-[type=warning]:bg-[color-mix(in_oklab,var(--color-warning)_13%,var(--color-background))] data-[type=warning]:text-foreground data-[type=warning]:[--_toast-hover:color-mix(in_oklab,var(--color-warning)_20%,transparent)]',
  'data-[type=error]:border-destructive/35 data-[type=error]:bg-[color-mix(in_oklab,var(--color-destructive)_9%,var(--color-background))] data-[type=error]:text-foreground data-[type=error]:[--_toast-hover:color-mix(in_oklab,var(--color-destructive)_14%,transparent)]',
  '[@media(max-width:40rem)]:inset-x-0 [@media(max-width:40rem)]:mx-auto [@media(max-width:40rem)]:max-w-full',
];
</script>

<template>
  <ArkToastRoot
    v-bind="attrs"
    :as-child="asChild"
    :class="cn(toastClasses, className)"
    data-slot="toast-root"
  >
    <slot />
  </ArkToastRoot>
</template>