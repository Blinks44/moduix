<script lang="ts">
    import { Link } from '@inertiajs/svelte';
    import {
        Breadcrumbs,
        BreadcrumbsItem,
        BreadcrumbsLink,
        BreadcrumbsList,
        BreadcrumbsPage,
        BreadcrumbsSeparator,
    } from '@/components/ui/breadcrumbs';
    import { asLinkProps } from '@/lib/link-props';
    import type { BreadcrumbItem as BreadcrumbItemType } from '@/types';

    let {
        breadcrumbs = [],
    }: {
        breadcrumbs: BreadcrumbItemType[];
    } = $props();
</script>

<Breadcrumbs>
    <BreadcrumbsList>
        {#each breadcrumbs as item, index (item.href)}
            <BreadcrumbsItem>
                {#if index === breadcrumbs.length - 1}
                    <BreadcrumbsPage>{item.title}</BreadcrumbsPage>
                {:else}
                    <BreadcrumbsLink>
                        {#snippet asChild(props)}
                            <Link {...asLinkProps(props())} href={item.href}>
                                {item.title}
                            </Link>
                        {/snippet}
                    </BreadcrumbsLink>
                {/if}
            </BreadcrumbsItem>
            {#if index !== breadcrumbs.length - 1}
                <BreadcrumbsSeparator />
            {/if}
        {/each}
    </BreadcrumbsList>
</Breadcrumbs>
