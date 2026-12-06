<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarNavigationButton,
    SidebarNavigationItem,
    SidebarNavigationList,
    SidebarTooltip,
} from '@/components/ui/sidebar';
import { useCurrentUrl } from '@/composables/useCurrentUrl';
import type { NavItem } from '@/types';

defineProps<{
    items: NavItem[];
}>();

const { isCurrentUrl } = useCurrentUrl();
</script>

<template>
    <SidebarGroup class="px-2 py-0">
        <SidebarGroupLabel>Platform</SidebarGroupLabel>
        <SidebarNavigationList>
            <SidebarNavigationItem v-for="item in items" :key="item.title">
                <SidebarTooltip :content="item.title">
                    <SidebarNavigationButton
                        as-child
                        :active="isCurrentUrl(item.href)"
                    >
                        <Link :href="item.href">
                            <component :is="item.icon" />
                            <span>{{ item.title }}</span>
                        </Link>
                    </SidebarNavigationButton>
                </SidebarTooltip>
            </SidebarNavigationItem>
        </SidebarNavigationList>
    </SidebarGroup>
</template>
