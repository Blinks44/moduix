<script lang="ts">
    import { page } from '@inertiajs/svelte';
    import type { Snippet } from 'svelte';
    import { Sidebar } from '@/components/ui/sidebar';
    import { cn } from '@/lib/utils';
    import type { AppVariant } from '@/types';

    let {
        variant = 'sidebar',
        class: className = '',
        children,
    }: {
        variant?: AppVariant;
        class?: string;
        children?: Snippet;
    } = $props();

    const isOpen = $derived(page.props.sidebarOpen);
</script>

{#if variant === 'header'}
    <div class={cn('flex min-h-screen w-full flex-col', className)}>
        {@render children?.()}
    </div>
{:else}
    <Sidebar
        mobileBreakpoint="48rem"
        defaultSize={isOpen ? ['16rem'] : ['3rem']}
        class={cn('h-auto min-h-svh border-0', className)}
    >
        {@render children?.()}
    </Sidebar>
{/if}
