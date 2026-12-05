<script setup lang="ts">
import type { DrawerCloseTriggerProps } from '@ark-ui/vue/drawer';
import { DrawerCloseTrigger as ArkDrawerCloseTrigger } from '@ark-ui/vue/drawer';
import type { HTMLAttributes } from 'vue';
import { useAttrs } from 'vue';

defineOptions({ inheritAttrs: false });

interface Props extends /* @vue-ignore */ DrawerCloseTriggerProps {
  asChild?: boolean;
  class?: HTMLAttributes['class'];
}

const { asChild = false, class: className } = defineProps<Props>();
defineSlots<{ default?: () => unknown }>();
const attrs = useAttrs();
</script>

<template>
  <ArkDrawerCloseTrigger
    v-bind="attrs"
    :as-child="asChild"
    :class="className"
    data-slot="drawer-close-trigger"
  >
    <slot />
  </ArkDrawerCloseTrigger>
</template>