<script lang="ts">
    import { Link } from '@inertiajs/svelte';
    import BookOpen from '@lucide/svelte/icons/book-open';
    import FolderGit2 from '@lucide/svelte/icons/folder-git-2';
    import LayoutGrid from '@lucide/svelte/icons/layout-grid';
    import type { Snippet } from 'svelte';
    import AppLogo from '@/components/AppLogo.svelte';
    import NavFooter from '@/components/NavFooter.svelte';
    import NavMain from '@/components/NavMain.svelte';
    import NavUser from '@/components/NavUser.svelte';
    import {
        SidebarContent,
        SidebarFooter,
        SidebarHeader,
        SidebarNavigationButton,
        SidebarNavigationItem,
        SidebarNavigationList,
        SidebarPanel,
        SidebarResizeTrigger,
    } from '@/components/ui/sidebar';
    import { asLinkProps } from '@/lib/link-props';
    import { toUrl } from '@/lib/utils';
    import { dashboard } from '@/routes';
    import type { NavItem } from '@/types';

    let {
        children,
    }: {
        children?: Snippet;
    } = $props();

    const mainNavItems: NavItem[] = [
        {
            title: 'Dashboard',
            href: dashboard(),
            icon: LayoutGrid,
        },
    ];

    const footerNavItems: NavItem[] = [
        {
            title: 'Repository',
            href: 'https://github.com/laravel/svelte-starter-kit',
            icon: FolderGit2,
        },
        {
            title: 'Documentation',
            href: 'https://laravel.com/docs/starter-kits#svelte',
            icon: BookOpen,
        },
    ];
</script>

<SidebarPanel>
    <SidebarHeader>
        <SidebarNavigationList>
            <SidebarNavigationItem>
                <SidebarNavigationButton size="lg">
                    {#snippet asChild(props)}
                        <Link {...asLinkProps(props())} href={toUrl(dashboard())}>
                            <AppLogo />
                        </Link>
                    {/snippet}
                </SidebarNavigationButton>
            </SidebarNavigationItem>
        </SidebarNavigationList>
    </SidebarHeader>

    <SidebarContent>
        <NavMain items={mainNavItems} />
    </SidebarContent>

    <SidebarFooter class="flex-col items-stretch">
        <NavFooter items={footerNavItems} class="mt-auto" />
        <NavUser />
    </SidebarFooter>
</SidebarPanel>
<SidebarResizeTrigger />
{@render children?.()}
