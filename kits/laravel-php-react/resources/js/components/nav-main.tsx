import { Link } from '@inertiajs/react';
import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarNavigationButton,
    SidebarNavigationItem,
    SidebarNavigationList,
    SidebarTooltip,
} from '@/components/ui/sidebar';
import { useCurrentUrl } from '@/hooks/use-current-url';
import type { NavItem } from '@/types';

export function NavMain({ items }: { items: NavItem[] }) {
    const { isCurrentUrl } = useCurrentUrl();

    return (
        <SidebarGroup className="px-2 py-0">
            <SidebarGroupLabel>Platform</SidebarGroupLabel>
            <SidebarNavigationList>
                {items.map((item) => (
                    <SidebarNavigationItem key={item.title}>
                        <SidebarTooltip content={item.title}>
                            <SidebarNavigationButton
                                asChild
                                active={isCurrentUrl(item.href)}
                            >
                                <Link href={item.href} prefetch>
                                    {item.icon && <item.icon />}
                                    <span>{item.title}</span>
                                </Link>
                            </SidebarNavigationButton>
                        </SidebarTooltip>
                    </SidebarNavigationItem>
                ))}
            </SidebarNavigationList>
        </SidebarGroup>
    );
}
