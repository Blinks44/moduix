<script setup lang="ts">
import type { ImageCropperImageProps } from '@ark-ui/vue/image-cropper';
import { ImageCropperImage as ArkImageCropperImage } from '@ark-ui/vue/image-cropper';
import { clsx } from 'clsx';
import type { HTMLAttributes } from 'vue';
import { useAttrs } from 'vue';
import styles from './ImageCropper.module.css';

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ImageCropperImageProps {
  class?: HTMLAttributes['class'];
}

const { class: className } = defineProps<Props>();

const attrs = useAttrs();
</script>

<template>
  <ArkImageCropperImage
    v-bind="attrs"
    :class="clsx(styles.image, className)"
    data-slot="image-cropper-image"
  />
</template>