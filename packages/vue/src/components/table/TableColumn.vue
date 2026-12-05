<script setup lang="ts">
import type { HTMLArkProps } from '@ark-ui/vue/factory';
import { ark } from '@ark-ui/vue/factory';
import type { HTMLAttributes } from 'vue';
import { useAttrs } from 'vue';

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ HTMLArkProps<'col'> {
  class?: HTMLAttributes['class'];
}

const { class: className } = defineProps<Props>();
const slots = defineSlots<{ default?: () => unknown }>();
const attrs = useAttrs();
</script>

<template>
  <ark.col
    v-bind="attrs"
    :class="className"
    data-scope="table"
    data-part="column"
    data-slot="table-column"
  >
    <template v-if="slots.default" #default><slot /></template>
  </ark.col>
</template>