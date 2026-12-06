import type { Link } from '@inertiajs/svelte';
import type { ComponentProps } from 'svelte';

export function asLinkProps(
    props: object,
): Omit<ComponentProps<typeof Link>, 'href'> {
    return props as Omit<ComponentProps<typeof Link>, 'href'>;
}
