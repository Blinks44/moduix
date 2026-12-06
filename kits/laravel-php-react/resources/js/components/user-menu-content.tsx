import { Link, router } from '@inertiajs/react';
import { LogOut, Settings } from 'lucide-react';
import { MenuItem, MenuItemGroup, MenuSeparator } from '@/components/ui/menu';
import { UserInfo } from '@/components/user-info';
import { useMobileNavigation } from '@/hooks/use-mobile-navigation';
import { logout } from '@/routes';
import { edit } from '@/routes/profile';
import type { User } from '@/types';

type Props = {
    user: User;
};

export function UserMenuContent({ user }: Props) {
    const cleanup = useMobileNavigation();

    const handleLogout = () => {
        cleanup();
        router.flushAll();
    };

    return (
        <>
            <div className="flex items-center gap-2 px-2 py-1.5 text-left text-sm">
                <UserInfo user={user} showEmail={true} />
            </div>
            <MenuSeparator />
            <MenuItemGroup>
                <MenuItem value="settings" asChild>
                    <Link
                        className="w-full cursor-pointer"
                        href={edit()}
                        prefetch
                        onClick={cleanup}
                    >
                        <Settings className="size-4" />
                        Settings
                    </Link>
                </MenuItem>
            </MenuItemGroup>
            <MenuSeparator />
            <MenuItem value="logout" asChild>
                <Link
                    className="w-full cursor-pointer"
                    href={logout()}
                    as="button"
                    onClick={handleLogout}
                    data-test="logout-button"
                >
                    <LogOut className="size-4" />
                    Log out
                </Link>
            </MenuItem>
        </>
    );
}
