<script setup lang="ts">
import type { StepsRootProviderProps } from '@ark-ui/vue/steps';
import { StepsRootProvider as ArkStepsRootProvider } from '@ark-ui/vue/steps';
import { clsx } from 'clsx';
import type { HTMLAttributes } from 'vue';
import { useAttrs } from 'vue';
import styles from './Steps.module.css';

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ StepsRootProviderProps {
  class?: HTMLAttributes['class'];
  value: StepsRootProviderProps['value'];
}

const { class: className, value } = defineProps<Props>();
defineSlots<{ default?: () => unknown }>();

const attrs = useAttrs();
</script>

<template>
  <ArkStepsRootProvider
    v-bind="attrs"
    :class="clsx(styles.root, className)"
    :value="value"
    data-slot="steps-root-provider"
  >
    <slot />
  </ArkStepsRootProvider>
</template>