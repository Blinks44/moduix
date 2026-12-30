// Keep the published layout stable for package exports and Tailwind's dist/components scan.
import { execSync } from 'node:child_process';
import {
  cpSync,
  globSync,
  mkdirSync,
  readFileSync,
  rmSync,
  watch,
  writeFileSync,
  renameSync,
} from 'node:fs';
import { dirname, relative, sep } from 'node:path';
import { copyFoundationStyles } from './copy-foundation-styles.mjs';

const staging = '.svelte-kit/package';
const manifest = JSON.parse(readFileSync('package.json', 'utf8'));

// svelte-package validates the intermediate src/ and types/ trees before we merge them.
// Foundation styles and presets are copied separately after packaging.
const entries = {};
for (const [name, entry] of Object.entries(manifest.exports)) {
  if (entry.svelte) {
    entries[name] = {
      types: entry.types.replace('./dist/', './dist/types/'),
      svelte: entry.svelte.replace('./dist/', './dist/src/'),
    };
  }
}

function build() {
  mkdirSync(staging, { recursive: true });
  writeFileSync(
    staging + '/package.json',
    JSON.stringify({
      type: 'module',
      exports: entries,
      peerDependencies: manifest.peerDependencies,
    }),
  );
  execSync('svelte-package --input ../../src', { cwd: staging, stdio: 'inherit' });

  const output = staging + '/dist/src';
  cpSync(staging + '/dist/types', output, { recursive: true });
  for (const file of globSync('**/*.{svelte,js,ts}', { cwd: output })) {
    const path = output + '/' + file;
    const source = readFileSync(path, 'utf8');
    // Registry files use shadcn aliases. npm consumers need relative imports.
    if (source.includes('@/lib/moduix/')) {
      const internal = relative(dirname(file), 'internal').split(sep).join('/');
      const prefix = internal.startsWith('.') ? internal : './' + internal;
      writeFileSync(
        path,
        source.replace(/(from ['"])@\/lib\/moduix\//g, '$1' + (internal ? prefix + '/' : './')),
      );
    }
    // Keep the declaration names used by existing Svelte consumers.
    if (path.endsWith('.d.svelte.ts'))
      renameSync(path, path.replace(/\.d\.svelte\.ts$/, '.svelte.d.ts'));
  }

  rmSync('dist', { recursive: true, force: true });
  renameSync(output, 'dist');
  copyFoundationStyles(Boolean(manifest.exports['./reset.css']));
  rmSync(staging, { recursive: true, force: true });
}

build();
if (process.argv.includes('--watch')) {
  let timer;
  watch('src', { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      try {
        build();
      } catch (error) {
        console.error(error.message);
      }
    }, 100);
  });
}