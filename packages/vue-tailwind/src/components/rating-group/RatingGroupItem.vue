<script setup lang="ts">
import type { RatingGroupItemProps } from '@ark-ui/vue/rating-group';
import { RatingGroupItem as ArkRatingGroupItem } from '@ark-ui/vue/rating-group';
import type { HTMLAttributes } from 'vue';
import { useAttrs } from 'vue';
import { cn } from '@/lib/moduix/cn';

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ RatingGroupItemProps {
  class?: HTMLAttributes['class'];
  index: RatingGroupItemProps['index'];
}

const { class: className, index } = defineProps<Props>();
defineSlots<{ default?: () => unknown }>();

const attrs = useAttrs();
</script>

<template>
  <ArkRatingGroupItem
    v-bind="attrs"
    :class="
      cn(
        'inline-flex cursor-pointer rounded-sm outline-focus-inset outline-offset-focus-inset outline-transparent focus-visible:outline-focus-inset focus-visible:outline-offset-1 focus-visible:outline-ring data-disabled:cursor-default data-invalid:focus-visible:outline-destructive data-readonly:cursor-default',
        className,
      )
    "
    :index="index"
    data-slot="rating-group-item"
  >
    <slot />
  </ArkRatingGroupItem>
</template>