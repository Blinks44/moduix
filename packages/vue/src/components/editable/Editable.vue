<script setup lang="ts">
import type { EditableRootEmits, EditableRootProps } from '@ark-ui/vue/editable';
import { EditableRoot as ArkEditableRoot } from '@ark-ui/vue/editable';
import { clsx } from 'clsx';
import type { HTMLAttributes } from 'vue';
import { useAttrs } from 'vue';
import styles from './Editable.module.css';

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ EditableRootProps {
  activationMode?: EditableRootProps['activationMode'];
  class?: HTMLAttributes['class'];
}

export interface Emits extends /* @vue-ignore */ EditableRootEmits {}

const { activationMode, class: className } = defineProps<Props>();
defineEmits<Emits>();
defineSlots<{ default?: () => unknown }>();

const attrs = useAttrs();
</script>

<template>
  <ArkEditableRoot
    v-bind="attrs"
    :activation-mode="activationMode ?? 'dblclick'"
    :class="clsx(styles.root, className)"
    data-slot="editable-root"
  >
    <slot />
  </ArkEditableRoot>
</template>