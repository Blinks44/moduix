import { usePage } from '@inertiajs/react';
import { ChevronsUpDown } from 'lucide-react';
import {
    Menu,
    MenuContent,
    MenuPositioner,
    MenuTrigger,
} from '@/components/ui/menu';
import {
    SidebarNavigationButton,
    SidebarNavigationItem,
    SidebarNavigationList,
    useSidebar,
} from '@/components/ui/sidebar';
import { UserInfo } from '@/components/user-info';
import { UserMenuContent } from '@/components/user-menu-content';

export function NavUser() {
    const { auth } = usePage().props;
    const { isMobile, state } = useSidebar();

    if (!auth.user) {
        return null;
    }

    return (
        <SidebarNavigationList>
            <SidebarNavigationItem>
                <Menu
                    positioning={{
                        placement: isMobile
                            ? 'bottom-end'
                            : state === 'collapsed'
                              ? 'right-end'
                              : 'top-end',
                        sameWidth: !isMobile && state !== 'collapsed',
                    }}
                >
                    <MenuTrigger asChild>
                        <SidebarNavigationButton
                            size="lg"
                            className="group text-sidebar-accent-foreground data-[state=open]:bg-sidebar-accent"
                            data-test="sidebar-menu-button"
                        >
                            <UserInfo user={auth.user} />
                            <ChevronsUpDown className="ml-auto size-4" />
                        </SidebarNavigationButton>
                    </MenuTrigger>
                    <MenuPositioner>
                        <MenuContent className="min-w-56 rounded-lg">
                            <UserMenuContent user={auth.user} />
                        </MenuContent>
                    </MenuPositioner>
                </Menu>
            </SidebarNavigationItem>
        </SidebarNavigationList>
    );
}
