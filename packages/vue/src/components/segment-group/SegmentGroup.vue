<script setup lang="ts">
import type { SegmentGroupRootEmits, SegmentGroupRootProps } from '@ark-ui/vue/segment-group';
import { SegmentGroupRoot as ArkSegmentGroupRoot } from '@ark-ui/vue/segment-group';
import { clsx } from 'clsx';
import type { HTMLAttributes } from 'vue';
import { useAttrs } from 'vue';
import styles from './SegmentGroup.module.css';

defineOptions({ inheritAttrs: false });

export type SegmentGroupSize = 'sm' | 'md' | 'lg';

export interface Props extends /* @vue-ignore */ SegmentGroupRootProps {
  class?: HTMLAttributes['class'];
  orientation?: 'horizontal' | 'vertical';
  size?: SegmentGroupSize;
}

export interface Emits extends /* @vue-ignore */ SegmentGroupRootEmits {}

const { class: className, orientation = 'horizontal', size = 'md' } = defineProps<Props>();
defineEmits<Emits>();
defineSlots<{ default?: () => unknown }>();

const attrs = useAttrs();
</script>

<template>
  <ArkSegmentGroupRoot
    v-bind="attrs"
    :class="clsx(styles.root, className)"
    :data-size="size"
    :orientation="orientation"
    data-slot="segment-group-root"
  >
    <slot />
  </ArkSegmentGroupRoot>
</template>