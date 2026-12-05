<script setup lang="ts">
import type { NumberInputValueTextProps } from '@ark-ui/vue/number-input';
import { NumberInputValueText as ArkNumberInputValueText } from '@ark-ui/vue/number-input';
import { clsx } from 'clsx';
import type { HTMLAttributes } from 'vue';
import { useAttrs } from 'vue';
import styles from './NumberInput.module.css';

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ NumberInputValueTextProps {
  class?: HTMLAttributes['class'];
}

const { class: className } = defineProps<Props>();
defineSlots<{ default?: () => unknown }>();

const attrs = useAttrs();
</script>

<template>
  <ArkNumberInputValueText
    v-bind="attrs"
    :class="clsx(styles.valueText, className)"
    data-slot="number-input-value-text"
  >
    <template v-if="$slots.default" #default>
      <slot />
    </template>
  </ArkNumberInputValueText>
</template>