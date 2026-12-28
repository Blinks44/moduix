<script setup lang="ts">
import type { AngleSliderControlProps } from '@ark-ui/vue/angle-slider';
import { AngleSliderControl as ArkAngleSliderControl } from '@ark-ui/vue/angle-slider';
import { clsx } from 'clsx';
import type { HTMLAttributes } from 'vue';
import { useAttrs } from 'vue';
import styles from './AngleSlider.module.css';

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ AngleSliderControlProps {
  class?: HTMLAttributes['class'];
}

const { class: className } = defineProps<Props>();
defineSlots<{ default?: () => unknown }>();

const attrs = useAttrs();
</script>

<template>
  <ArkAngleSliderControl
    v-bind="attrs"
    :class="clsx(styles.control, className)"
    data-slot="angle-slider-control"
  >
    <slot />
  </ArkAngleSliderControl>
</template>