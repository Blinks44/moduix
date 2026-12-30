import { cpSync } from 'node:fs';
import { basename } from 'node:path';

export function copyFoundationStyles(includeReset) {
  const skipped = new Set(['variables-ark.css']);
  if (!includeReset) {
    skipped.add('reset.css');
  } else {
    skipped.add('tailwind.css');
    skipped.add('tailwind-theme.css');
  }

  cpSync('../foundation/src/styles', 'dist/styles', {
    recursive: true,
    filter: (source) => !skipped.has(basename(source)),
  });
  cpSync('../foundation/src/presets', 'dist/presets', { recursive: true });
}