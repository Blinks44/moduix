import { Link } from '@inertiajs/react';
import { Fragment } from 'react';
import {
    Breadcrumbs as ModuixBreadcrumbs,
    BreadcrumbsItem,
    BreadcrumbsLink,
    BreadcrumbsList,
    BreadcrumbsPage,
    BreadcrumbsSeparator,
} from '@/components/ui/breadcrumbs';
import type { BreadcrumbItem as BreadcrumbItemType } from '@/types';

export function Breadcrumbs({
    breadcrumbs,
}: {
    breadcrumbs: BreadcrumbItemType[];
}) {
    return (
        <>
            {breadcrumbs.length > 0 && (
                <ModuixBreadcrumbs>
                    <BreadcrumbsList>
                        {breadcrumbs.map((item, index) => {
                            const isLast = index === breadcrumbs.length - 1;

                            return (
                                <Fragment key={index}>
                                    <BreadcrumbsItem>
                                        {isLast ? (
                                            <BreadcrumbsPage>
                                                {item.title}
                                            </BreadcrumbsPage>
                                        ) : (
                                            <BreadcrumbsLink asChild>
                                                <Link href={item.href}>
                                                    {item.title}
                                                </Link>
                                            </BreadcrumbsLink>
                                        )}
                                    </BreadcrumbsItem>
                                    {!isLast && <BreadcrumbsSeparator />}
                                </Fragment>
                            );
                        })}
                    </BreadcrumbsList>
                </ModuixBreadcrumbs>
            )}
        </>
    );
}
