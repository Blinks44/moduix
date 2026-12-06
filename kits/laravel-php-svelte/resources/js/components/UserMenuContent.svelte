<script lang="ts">
    import { Link, router } from '@inertiajs/svelte';
    import LogOut from '@lucide/svelte/icons/log-out';
    import Settings from '@lucide/svelte/icons/settings';
    import {
        MenuItem,
        MenuItemGroup,
        MenuSeparator,
    } from '@/components/ui/menu';
    import UserInfo from '@/components/UserInfo.svelte';
    import { asLinkProps } from '@/lib/link-props';
    import { toUrl } from '@/lib/utils';
    import { logout } from '@/routes';
    import { edit } from '@/routes/profile';
    import type { User } from '@/types';

    let {
        user,
    }: {
        user: User;
    } = $props();

    function handleLogout() {
        router.flushAll();
    }
</script>

<div class="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
    <UserInfo {user} showEmail={true} />
</div>
<MenuSeparator />
<MenuItemGroup>
    <MenuItem value="settings">
        {#snippet asChild(props)}
            <Link {...asLinkProps(props())} href={toUrl(edit())} prefetch>
                <Settings class="mr-2 h-4 w-4" />
                Settings
            </Link>
        {/snippet}
    </MenuItem>
</MenuItemGroup>
<MenuSeparator />
<MenuItem value="logout">
    {#snippet asChild(props)}
        <Link
            {...asLinkProps(props({ onclick: handleLogout }))}
            href={logout()}
            as="button"
            data-test="logout-button"
        >
            <LogOut class="mr-2 h-4 w-4" />
            Log out
        </Link>
    {/snippet}
</MenuItem>
