<script setup lang="ts">
import type { SegmentGroupRootEmits, SegmentGroupRootProps } from '@ark-ui/vue/segment-group';
import { SegmentGroupRoot as ArkSegmentGroupRoot } from '@ark-ui/vue/segment-group';
import type { HTMLAttributes } from 'vue';
import { useAttrs } from 'vue';
import { cn } from '@/lib/moduix/cn';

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
const rootClass =
  'group/segment-group isolate inline-flex max-w-full gap-1 rounded-lg border border-border bg-muted p-1 text-foreground [--_segment-group-size:var(--moduix-size-md)] data-disabled:opacity-disabled data-invalid:border-destructive data-[orientation=vertical]:flex-col data-[size=lg]:[--_segment-group-size:var(--moduix-size-lg)] data-[size=sm]:[--_segment-group-size:var(--moduix-size-sm)]';
</script>

<template>
  <ArkSegmentGroupRoot
    v-bind="attrs"
    :class="cn(rootClass, className)"
    :data-size="size"
    :orientation="orientation"
    data-slot="segment-group-root"
  >
    <slot />
  </ArkSegmentGroupRoot>
</template>