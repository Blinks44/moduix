<script setup lang="ts">
import { usePage } from '@inertiajs/vue3';
import { ChevronsUpDown } from '@lucide/vue';
import { computed } from 'vue';
import {
    Menu,
    MenuContent,
    MenuPositioner,
    MenuTrigger,
} from '@/components/ui/menu';
import {
    SidebarNavigationButton,
    SidebarNavigationItem,
    SidebarNavigationList,
    useSidebar,
} from '@/components/ui/sidebar';
import UserInfo from '@/components/UserInfo.vue';
import UserMenuContent from '@/components/UserMenuContent.vue';

const page = usePage();
const user = computed(() => page.props.auth.user);
const { isMobile, state } = useSidebar();

const positioning = computed(() => ({
    placement: isMobile.value
        ? ('bottom-end' as const)
        : state.value === 'collapsed'
          ? ('right-end' as const)
          : ('top-end' as const),
    gutter: 4,
}));
</script>

<template>
    <SidebarNavigationList>
        <SidebarNavigationItem>
            <Menu :positioning="positioning">
                <MenuTrigger as-child>
                    <SidebarNavigationButton
                        size="lg"
                        class="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                        data-test="sidebar-menu-button"
                    >
                        <UserInfo :user="user" />
                        <ChevronsUpDown class="ml-auto size-4" />
                    </SidebarNavigationButton>
                </MenuTrigger>
                <MenuPositioner>
                    <MenuContent class="min-w-56 rounded-lg">
                        <UserMenuContent :user="user" />
                    </MenuContent>
                </MenuPositioner>
            </Menu>
        </SidebarNavigationItem>
    </SidebarNavigationList>
</template>
