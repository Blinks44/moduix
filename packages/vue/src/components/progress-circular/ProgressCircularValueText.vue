<script setup lang="ts">
import type { ProgressValueTextProps } from '@ark-ui/vue/progress';
import { ProgressValueText as ArkProgressValueText } from '@ark-ui/vue/progress';
import { clsx } from 'clsx';
import type { HTMLAttributes } from 'vue';
import { useAttrs } from 'vue';
import styles from './ProgressCircular.module.css';

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ProgressValueTextProps {
  class?: HTMLAttributes['class'];
}

const { class: className } = defineProps<Props>();
defineSlots<{ default?: () => unknown }>();

const attrs = useAttrs();
</script>

<template>
  <ArkProgressValueText
    v-bind="attrs"
    :class="clsx(styles.valueText, className)"
    data-slot="progress-circular-value-text"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkProgressValueText>
</template>