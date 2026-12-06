import { AlertCircleIcon } from 'lucide-react';
import {
    Alert,
    AlertContent,
    AlertDescription,
    AlertIndicator,
    AlertTitle,
} from '@/components/ui/alert';

export default function AlertError({
    errors,
    title,
}: {
    errors: string[];
    title?: string;
}) {
    return (
        <Alert status="error">
            <AlertIndicator>
                <AlertCircleIcon />
            </AlertIndicator>
            <AlertContent>
                <AlertTitle>{title || 'Something went wrong.'}</AlertTitle>
                <AlertDescription>
                    <ul className="list-inside list-disc text-sm">
                        {Array.from(new Set(errors)).map((error, index) => (
                            <li key={index}>{error}</li>
                        ))}
                    </ul>
                </AlertDescription>
            </AlertContent>
        </Alert>
    );
}
