<script lang="ts">
    import PanelLeft from '@lucide/svelte/icons/panel-left';
    import Breadcrumbs from '@/components/Breadcrumbs.svelte';
    import { SidebarTrigger } from '@/components/ui/sidebar';
    import type { BreadcrumbItem } from '@/types';

    let {
        breadcrumbs = [],
    }: {
        breadcrumbs?: BreadcrumbItem[];
    } = $props();
</script>

<header
    class="flex h-16 shrink-0 items-center gap-2 border-b border-sidebar-border/70 px-6 transition-[width,height] ease-linear md:px-4"
>
    <div class="flex items-center gap-2">
        <SidebarTrigger
            class="static mx-0 -ml-1 translate-y-0 border-0 bg-transparent text-foreground shadow-none hover:bg-accent"
        >
            <PanelLeft class="size-4" />
        </SidebarTrigger>
        {#if breadcrumbs && breadcrumbs.length > 0}
            <Breadcrumbs {breadcrumbs} />
        {/if}
    </div>
</header>
