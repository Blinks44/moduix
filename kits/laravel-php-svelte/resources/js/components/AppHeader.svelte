<script lang="ts">
    import { Link, page } from '@inertiajs/svelte';
    import BookOpen from '@lucide/svelte/icons/book-open';
    import Folder from '@lucide/svelte/icons/folder';
    import LayoutGrid from '@lucide/svelte/icons/layout-grid';
    import MenuIcon from '@lucide/svelte/icons/menu';
    import Search from '@lucide/svelte/icons/search';
    import AppLogo from '@/components/AppLogo.svelte';
    import AppLogoIcon from '@/components/AppLogoIcon.svelte';
    import Breadcrumbs from '@/components/Breadcrumbs.svelte';
    import {
        Avatar,
        AvatarFallback,
        AvatarImage,
    } from '@/components/ui/avatar';
    import { Button } from '@/components/ui/button';
    import {
        Drawer,
        DrawerCloseIcon,
        DrawerHeader,
        DrawerPanel,
        DrawerTitle,
        DrawerTrigger,
    } from '@/components/ui/drawer';
    import {
        Menu,
        MenuContent,
        MenuPositioner,
        MenuTrigger,
    } from '@/components/ui/menu';
    import {
        NavigationMenu,
        NavigationMenuItem,
        NavigationMenuLink,
        NavigationMenuList,
    } from '@/components/ui/navigation-menu';
    import {
        Tooltip,
        TooltipPanel,
        TooltipTrigger,
    } from '@/components/ui/tooltip';
    import UserMenuContent from '@/components/UserMenuContent.svelte';
    import { currentUrlState } from '@/lib/currentUrl.svelte';
    import { getInitials } from '@/lib/initials';
    import { asLinkProps } from '@/lib/link-props';
    import { toUrl } from '@/lib/utils';
    import { dashboard } from '@/routes';
    import type { BreadcrumbItem, NavItem } from '@/types';

    let {
        breadcrumbs = [],
    }: {
        breadcrumbs?: BreadcrumbItem[];
    } = $props();

    const auth = $derived(page.props.auth);
    const url = currentUrlState();

    const activeItemStyles =
        'text-neutral-900 dark:bg-neutral-800 dark:text-neutral-100';

    const mainNavItems: NavItem[] = [
        {
            title: 'Dashboard',
            href: dashboard(),
            icon: LayoutGrid,
        },
    ];

    const rightNavItems: NavItem[] = [
        {
            title: 'Repository',
            href: 'https://github.com/laravel/svelte-starter-kit',
            icon: Folder,
        },
        {
            title: 'Documentation',
            href: 'https://laravel.com/docs/starter-kits#svelte',
            icon: BookOpen,
        },
    ];
</script>

<div>
    <div class="border-b border-sidebar-border/80">
        <div class="mx-auto flex h-16 items-center px-4 md:max-w-7xl">
            <!-- Mobile Menu -->
            <div class="lg:hidden">
                <Drawer swipeDirection="start">
                    <DrawerTrigger>
                        {#snippet asChild(props)}
                            <Button
                                {...props()}
                                variant="ghost"
                                size="icon-md"
                                class="mr-2 h-9 w-9"
                            >
                                <MenuIcon class="h-5 w-5" />
                            </Button>
                        {/snippet}
                    </DrawerTrigger>
                    <DrawerPanel class="w-[300px] p-6">
                        <DrawerTitle class="sr-only"
                            >Navigation menu</DrawerTitle
                        >
                        <DrawerHeader class="flex justify-start text-left">
                            <AppLogoIcon
                                class="size-6 fill-current text-black dark:text-white"
                            />
                        </DrawerHeader>
                        <DrawerCloseIcon />
                        <div
                            class="flex h-full flex-1 flex-col justify-between space-y-4 pt-6 pb-10"
                        >
                            <nav class="-mx-3 space-y-1">
                                {#each mainNavItems as item (toUrl(item.href))}
                                    <Link
                                        href={toUrl(item.href)}
                                        class="flex items-center gap-x-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-accent {url.whenCurrentUrl(
                                            item.href,
                                            url.currentUrl,
                                            activeItemStyles,
                                            '',
                                        ) ?? ''}"
                                    >
                                        {#if item.icon}
                                            <item.icon class="h-5 w-5" />
                                        {/if}
                                        {item.title}
                                    </Link>
                                {/each}
                            </nav>
                            <div class="flex flex-col space-y-4">
                                {#each rightNavItems as item (toUrl(item.href))}
                                    <a
                                        href={toUrl(item.href)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        class="flex items-center space-x-2 text-sm font-medium"
                                    >
                                        {#if item.icon}
                                            <item.icon class="h-5 w-5" />
                                        {/if}
                                        <span>{item.title}</span>
                                    </a>
                                {/each}
                            </div>
                        </div>
                    </DrawerPanel>
                </Drawer>
            </div>

            <Link href={toUrl(dashboard())} class="flex items-center gap-x-2">
                <AppLogo />
            </Link>

            <!-- Desktop Menu -->
            <div class="hidden h-full lg:flex lg:flex-1">
                <NavigationMenu class="ml-10 flex h-full items-stretch">
                    <NavigationMenuList
                        class="flex h-full items-stretch space-x-2"
                    >
                        {#each mainNavItems as item (toUrl(item.href))}
                            <NavigationMenuItem
                                value={item.title}
                                class="relative flex h-full items-center"
                            >
                                <NavigationMenuLink
                                    current={url.isCurrentUrl(
                                        item.href,
                                        url.currentUrl,
                                    )}
                                    class="{url.whenCurrentUrl(
                                        item.href,
                                        url.currentUrl,
                                        activeItemStyles,
                                        '',
                                    ) ?? ''} h-9 cursor-pointer px-4"
                                >
                                    {#snippet asChild(props)}
                                        <Link
                                            {...asLinkProps(props())}
                                            href={toUrl(item.href)}
                                        >
                                            {#if item.icon}
                                                <item.icon
                                                    class="mr-2 h-4 w-4"
                                                />
                                            {/if}
                                            {item.title}
                                        </Link>
                                    {/snippet}
                                </NavigationMenuLink>
                                {#if url.isCurrentUrl(item.href, url.currentUrl)}
                                    <div
                                        class="absolute bottom-0 left-0 h-0.5 w-full translate-y-px bg-black dark:bg-white"
                                    ></div>
                                {/if}
                            </NavigationMenuItem>
                        {/each}
                    </NavigationMenuList>
                </NavigationMenu>
            </div>

            <div class="ml-auto flex items-center space-x-2">
                <div class="relative flex items-center space-x-1">
                    <Button
                        variant="ghost"
                        size="icon-md"
                        class="group h-9 w-9 cursor-pointer"
                    >
                        <Search
                            class="size-5 opacity-80 group-hover:opacity-100"
                        />
                    </Button>

                    <div class="hidden space-x-1 lg:flex">
                        {#each rightNavItems as item (toUrl(item.href))}
                            <Tooltip openDelay={0}>
                                <TooltipTrigger>
                                    {#snippet asChild(props)}
                                        <a
                                            {...props()}
                                            href={toUrl(item.href)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            class="group inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
                                        >
                                            <span class="sr-only"
                                                >{item.title}</span
                                            >
                                            <item.icon
                                                class="size-5 opacity-80 group-hover:opacity-100"
                                            />
                                        </a>
                                    {/snippet}
                                </TooltipTrigger>
                                <TooltipPanel>
                                    <p>{item.title}</p>
                                </TooltipPanel>
                            </Tooltip>
                        {/each}
                    </div>
                </div>

                <Menu positioning={{ placement: 'bottom-end' }}>
                    <MenuTrigger>
                        {#snippet asChild(props)}
                            <Button
                                {...props()}
                                variant="ghost"
                                size="icon-md"
                                class="relative size-10 w-auto rounded-full p-1 focus-within:ring-2 focus-within:ring-primary"
                            >
                                <Avatar
                                    class="size-8 overflow-hidden rounded-full"
                                >
                                    {#if auth.user?.avatar}
                                        <AvatarImage
                                            src={auth.user.avatar}
                                            alt={auth.user?.name}
                                        />
                                    {/if}
                                    <AvatarFallback
                                        class="rounded-lg bg-neutral-200 font-semibold text-black dark:bg-neutral-700 dark:text-white"
                                    >
                                        {getInitials(auth.user?.name ?? '')}
                                    </AvatarFallback>
                                </Avatar>
                            </Button>
                        {/snippet}
                    </MenuTrigger>
                    <MenuPositioner>
                        <MenuContent class="w-56">
                            {#if auth.user}
                                <UserMenuContent user={auth.user} />
                            {/if}
                        </MenuContent>
                    </MenuPositioner>
                </Menu>
            </div>
        </div>
    </div>

    {#if breadcrumbs.length > 1}
        <div class="flex w-full border-b border-sidebar-border/70">
            <div
                class="mx-auto flex h-12 w-full items-center justify-start px-4 text-neutral-500 md:max-w-7xl"
            >
                <Breadcrumbs {breadcrumbs} />
            </div>
        </div>
    {/if}
</div>
