<script setup lang="ts">
import type { MenuItemGroupProps } from '@ark-ui/vue/menu';
import { MenuItemGroup as ArkMenuItemGroup } from '@ark-ui/vue/menu';
import { clsx } from 'clsx';
import type { HTMLAttributes } from 'vue';
import { useAttrs } from 'vue';
import styles from './Menu.module.css';

defineOptions({ inheritAttrs: false });

interface Props extends /* @vue-ignore */ MenuItemGroupProps {
  class?: HTMLAttributes['class'];
}

const { class: className } = defineProps<Props>();
defineSlots<{ default?: () => unknown }>();
const attrs = useAttrs();
</script>

<template>
  <ArkMenuItemGroup
    v-bind="attrs"
    :class="clsx(styles.itemGroup, className)"
    data-slot="menu-item-group"
  >
    <slot />
  </ArkMenuItemGroup>
</template>