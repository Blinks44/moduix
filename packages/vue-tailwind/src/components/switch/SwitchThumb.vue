<script setup lang="ts">
import type { SwitchThumbProps as ArkSwitchThumbProps } from '@ark-ui/vue/switch';
import { SwitchThumb as ArkSwitchThumb } from '@ark-ui/vue/switch';
import type { HTMLAttributes } from 'vue';
import { useAttrs } from 'vue';
import { cn } from '@/lib/moduix/cn';

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ArkSwitchThumbProps {
  class?: HTMLAttributes['class'];
}

const { class: className } = defineProps<Props>();
defineSlots<{ default?: () => unknown }>();

const attrs = useAttrs();
</script>

<template>
  <ArkSwitchThumb
    v-bind="attrs"
    :class="
      cn(
        'absolute inset-y-0 start-0.5 my-auto inline-flex aspect-square h-[calc(100%-var(--moduix-spacing-0-5)*2)] [transform:translateX(0cqi)_translateX(0%)] items-center justify-center rounded-full bg-white text-muted-foreground shadow-sm transition-[transform,background-color,color] duration-normal ease-in-out data-[state=checked]:[transform:translateX(100cqi)_translateX(-100%)] data-[state=checked]:bg-primary-foreground data-[state=checked]:text-primary [&>svg]:size-[65%] data-[state=checked]:[&[dir=rtl]]:[transform:translateX(-100cqi)_translateX(100%)]',
        className,
      )
    "
    data-slot="switch-thumb"
  >
    <slot />
  </ArkSwitchThumb>
</template>