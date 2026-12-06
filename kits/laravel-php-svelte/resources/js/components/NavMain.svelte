<script lang="ts">
    import { Link } from '@inertiajs/svelte';
    import {
        SidebarGroup,
        SidebarGroupLabel,
        SidebarNavigationButton,
        SidebarNavigationItem,
        SidebarNavigationList,
        SidebarTooltip,
    } from '@/components/ui/sidebar';
    import { currentUrlState } from '@/lib/currentUrl.svelte';
    import { asLinkProps } from '@/lib/link-props';
    import { toUrl } from '@/lib/utils';
    import type { NavItem } from '@/types';

    let {
        items = [],
    }: {
        items: NavItem[];
    } = $props();

    const url = currentUrlState();
</script>

<SidebarGroup class="px-2 py-0">
    <SidebarGroupLabel>Platform</SidebarGroupLabel>
    <SidebarNavigationList>
        {#each items as item (toUrl(item.href))}
            <SidebarNavigationItem>
                <SidebarTooltip content={item.title}>
                    {#snippet children(triggerProps)}
                        <SidebarNavigationButton
                            {...triggerProps()}
                            active={url.isCurrentUrl(item.href, url.currentUrl)}
                        >
                            {#snippet asChild(props)}
                                <Link
                                    {...asLinkProps(props())}
                                    href={toUrl(item.href)}
                                >
                                    {#if item.icon}
                                        <item.icon class="size-4 shrink-0" />
                                    {/if}
                                    <span>{item.title}</span>
                                </Link>
                            {/snippet}
                        </SidebarNavigationButton>
                    {/snippet}
                </SidebarTooltip>
            </SidebarNavigationItem>
        {/each}
    </SidebarNavigationList>
</SidebarGroup>
