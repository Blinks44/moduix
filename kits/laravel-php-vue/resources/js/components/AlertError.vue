<script setup lang="ts">
import { AlertCircle } from '@lucide/vue';
import { computed } from 'vue';
import {
    Alert,
    AlertContent,
    AlertDescription,
    AlertIndicator,
    AlertTitle,
} from '@/components/ui/alert';

type Props = {
    errors: string[];
    title?: string;
};

const props = withDefaults(defineProps<Props>(), {
    title: 'Something went wrong.',
});

const uniqueErrors = computed(() => Array.from(new Set(props.errors)));
</script>

<template>
    <Alert status="error">
        <AlertIndicator>
            <AlertCircle class="size-4" />
        </AlertIndicator>
        <AlertContent>
            <AlertTitle>{{ title }}</AlertTitle>
            <AlertDescription>
                <ul class="list-inside list-disc text-sm">
                    <li v-for="(error, index) in uniqueErrors" :key="index">
                        {{ error }}
                    </li>
                </ul>
            </AlertDescription>
        </AlertContent>
    </Alert>
</template>
