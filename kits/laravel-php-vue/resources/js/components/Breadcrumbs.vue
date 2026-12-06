<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import {
    Breadcrumbs,
    BreadcrumbsItem,
    BreadcrumbsLink,
    BreadcrumbsList,
    BreadcrumbsPage,
    BreadcrumbsSeparator,
} from '@/components/ui/breadcrumbs';
import type { BreadcrumbItem as BreadcrumbItemType } from '@/types';

type Props = {
    breadcrumbs: BreadcrumbItemType[];
};

defineProps<Props>();
</script>

<template>
    <Breadcrumbs>
        <BreadcrumbsList>
            <template v-for="(item, index) in breadcrumbs" :key="index">
                <BreadcrumbsItem>
                    <template v-if="index === breadcrumbs.length - 1">
                        <BreadcrumbsPage>{{ item.title }}</BreadcrumbsPage>
                    </template>
                    <template v-else>
                        <BreadcrumbsLink as-child>
                            <Link :href="item.href">{{ item.title }}</Link>
                        </BreadcrumbsLink>
                    </template>
                </BreadcrumbsItem>
                <BreadcrumbsSeparator
                    v-if="index !== breadcrumbs.length - 1"
                />
            </template>
        </BreadcrumbsList>
    </Breadcrumbs>
</template>
