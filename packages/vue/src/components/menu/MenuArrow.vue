<script setup lang="ts">
import type { MenuArrowProps } from '@ark-ui/vue/menu';
import { MenuArrow as ArkMenuArrow } from '@ark-ui/vue/menu';
import type { HTMLAttributes } from 'vue';
import { useAttrs } from 'vue';
import MenuArrowTip from './MenuArrowTip.vue';

defineOptions({ inheritAttrs: false });

interface Props extends /* @vue-ignore */ MenuArrowProps {
  class?: HTMLAttributes['class'];
}

const { class: className } = defineProps<Props>();
defineSlots<{ default?: () => unknown }>();
const attrs = useAttrs();
</script>

<template>
  <ArkMenuArrow v-bind="attrs" :class="className" data-slot="menu-arrow">
    <slot><MenuArrowTip /></slot>
  </ArkMenuArrow>
</template>