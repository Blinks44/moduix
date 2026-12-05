<script setup lang="ts">
import type { TourBackdropProps } from '@ark-ui/vue/tour';
import { TourBackdrop as ArkTourBackdrop } from '@ark-ui/vue/tour';
import { useForwardExpose } from '@ark-ui/vue/utils';
import { clsx } from 'clsx';
import type { HTMLAttributes } from 'vue';
import { useAttrs } from 'vue';
import OverlayPortal from '@/lib/moduix/overlayPortal/OverlayPortal.vue';
import styles from './Tour.module.css';

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ TourBackdropProps {
  class?: HTMLAttributes['class'];
}

const { class: className } = defineProps<Props>();
defineSlots<{ default?: () => unknown }>();

const attrs = useAttrs();
const { forwardRef } = useForwardExpose();
</script>

<template>
  <OverlayPortal>
    <ArkTourBackdrop
      :ref="forwardRef"
      v-bind="attrs"
      :class="clsx(styles.backdrop, className)"
      data-slot="tour-backdrop"
    >
      <slot />
    </ArkTourBackdrop>
  </OverlayPortal>
</template>