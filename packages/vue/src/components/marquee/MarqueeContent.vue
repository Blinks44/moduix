<script setup lang="ts">
import type { MarqueeContentProps } from '@ark-ui/vue/marquee';
import { MarqueeContent as ArkMarqueeContent } from '@ark-ui/vue/marquee';
import { clsx } from 'clsx';
import type { HTMLAttributes } from 'vue';
import { useAttrs } from 'vue';
import styles from './Marquee.module.css';

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ MarqueeContentProps {
  class?: HTMLAttributes['class'];
}

const { class: className } = defineProps<Props>();
defineSlots<{ default?: () => unknown }>();

const attrs = useAttrs();
</script>

<template>
  <ArkMarqueeContent
    v-bind="attrs"
    :class="clsx(styles.content, className)"
    data-slot="marquee-content"
  >
    <slot />
  </ArkMarqueeContent>
</template>