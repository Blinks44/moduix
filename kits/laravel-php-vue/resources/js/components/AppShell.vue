<script setup lang="ts">
import { usePage } from '@inertiajs/vue3';
import { Sidebar } from '@/components/ui/sidebar';
import type { AppVariant } from '@/types';

type Props = {
    variant?: AppVariant;
};

withDefaults(defineProps<Props>(), {
    variant: 'sidebar',
});

const isOpen = usePage().props.sidebarOpen;
</script>

<template>
    <div v-if="variant === 'header'" class="flex min-h-screen w-full flex-col">
        <slot />
    </div>
    <Sidebar
        v-else
        mobile-breakpoint="48rem"
        :default-size="isOpen ? ['16rem'] : ['3rem']"
        class="min-h-svh"
    >
        <slot />
    </Sidebar>
</template>
