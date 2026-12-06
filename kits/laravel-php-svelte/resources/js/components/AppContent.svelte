<script lang="ts">
    import type { Snippet } from 'svelte';
    import { SidebarInset } from '@/components/ui/sidebar';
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
</script>

{#if variant === 'sidebar'}
    <SidebarInset class={cn('flex flex-1 flex-col', className)}>
        <main class="flex flex-1 flex-col">
            {@render children?.()}
        </main>
    </SidebarInset>
{:else}
    <main
        class={cn(
            'mx-auto flex h-full w-full max-w-7xl flex-1 flex-col gap-4 rounded-xl',
            className,
        )}
    >
        {@render children?.()}
    </main>
{/if}
