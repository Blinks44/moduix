<script lang="ts">
    import { page } from '@inertiajs/svelte';
    import ChevronsUpDown from '@lucide/svelte/icons/chevrons-up-down';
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
    import UserInfo from '@/components/UserInfo.svelte';
    import UserMenuContent from '@/components/UserMenuContent.svelte';

    const user = $derived(page.props.auth.user);
    const sidebar = useSidebar();
</script>

{#if user}
    <SidebarNavigationList>
        <SidebarNavigationItem>
            <Menu
                positioning={{
                    placement: sidebar.isMobile
                        ? 'bottom-end'
                        : sidebar.state === 'collapsed'
                          ? 'right-end'
                          : 'top-end',
                    gutter: 4,
                }}
            >
                <MenuTrigger>
                    {#snippet asChild(props)}
                        <SidebarNavigationButton
                            {...props()}
                            size="lg"
                            class="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                            data-test="sidebar-menu-button"
                        >
                            <UserInfo {user} />
                            <ChevronsUpDown class="ml-auto size-4" />
                        </SidebarNavigationButton>
                    {/snippet}
                </MenuTrigger>
                <MenuPositioner>
                    <MenuContent class="min-w-56 rounded-lg">
                        <UserMenuContent {user} />
                    </MenuContent>
                </MenuPositioner>
            </Menu>
        </SidebarNavigationItem>
    </SidebarNavigationList>
{/if}
