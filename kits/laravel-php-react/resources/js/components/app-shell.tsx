import { usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { Sidebar } from '@/components/ui/sidebar';
import type { AppVariant } from '@/types';

type Props = {
    children: ReactNode;
    variant?: AppVariant;
};

export function AppShell({ children, variant = 'sidebar' }: Props) {
    const isOpen = usePage().props.sidebarOpen;

    if (variant === 'header') {
        return (
            <div className="flex min-h-screen w-full flex-col">{children}</div>
        );
    }

    return (
        <Sidebar
            mobileBreakpoint="48rem"
            defaultSize={isOpen ? ['16rem'] : ['3rem']}
            className="min-h-dvh border-0"
        >
            {children}
        </Sidebar>
    );
}
