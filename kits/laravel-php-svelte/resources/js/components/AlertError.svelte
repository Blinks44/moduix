<script lang="ts">
    import CircleAlert from '@lucide/svelte/icons/circle-alert';
    import {
        Alert,
        AlertContent,
        AlertDescription,
        AlertIndicator,
        AlertTitle,
    } from '@/components/ui/alert';

    let {
        errors = [],
        title = 'Something went wrong.',
    }: {
        errors: string[];
        title?: string;
    } = $props();

    const uniqueErrors = $derived([...new Set(errors)]);
</script>

<Alert status="error">
    <AlertIndicator>
        <CircleAlert class="size-4" />
    </AlertIndicator>
    <AlertContent>
        <AlertTitle>{title}</AlertTitle>
        <AlertDescription>
            <ul class="list-inside list-disc text-sm">
                {#each uniqueErrors as error (error)}
                    <li>{error}</li>
                {/each}
            </ul>
        </AlertDescription>
    </AlertContent>
</Alert>
