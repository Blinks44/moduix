<script setup lang="ts">
import type { MenuPositionerProps } from '@ark-ui/vue/menu';
import { MenuPositioner as ArkMenuPositioner } from '@ark-ui/vue/menu';
import { clsx } from 'clsx';
import type { HTMLAttributes } from 'vue';
import { useAttrs } from 'vue';
import OverlayPortal from '@/lib/moduix/overlayPortal/OverlayPortal.vue';
import styles from './Menu.module.css';

defineOptions({ inheritAttrs: false });

interface Props extends /* @vue-ignore */ MenuPositionerProps {
  class?: HTMLAttributes['class'];
}

const { class: className } = defineProps<Props>();
defineSlots<{ default?: () => unknown }>();
const attrs = useAttrs();
</script>

<template>
  <OverlayPortal>
    <ArkMenuPositioner
      v-bind="attrs"
      :class="clsx(styles.positioner, className)"
      data-slot="menu-positioner"
    >
      <slot />
    </ArkMenuPositioner>
  </OverlayPortal>
</template>