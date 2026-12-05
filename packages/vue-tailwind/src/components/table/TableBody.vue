<script setup lang="ts">
import type { HTMLArkProps } from '@ark-ui/vue/factory';
import { ark } from '@ark-ui/vue/factory';
import type { HTMLAttributes } from 'vue';
import { useAttrs } from 'vue';

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ HTMLArkProps<'tbody'> {
  class?: HTMLAttributes['class'];
}

const { class: className } = defineProps<Props>();
defineSlots<{ default?: () => unknown }>();

const attrs = useAttrs();
</script>

<template>
  <ark.tbody
    v-bind="attrs"
    :class="className"
    data-scope="table"
    data-part="body"
    data-slot="table-body"
  >
    <slot />
  </ark.tbody>
</template>