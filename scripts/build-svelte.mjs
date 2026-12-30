// Keep the published layout stable for package exports and Tailwind's dist/components scan.
import { execSync } from 'node:child_process';
import {
  cpSync,
  globSync,
  mkdirSync,
  readFileSync,
  renameSync,
  rmSync,
  watch,
  writeFileSync,
} from 'node:fs';
import { basename, dirname, relative, sep } from 'node:path';

const staging = '.svelte-kit/package';
const manifest = JSON.parse(readFileSync('package.json', 'utf8'));
const aliasPrefixRe = /((?:from\s+|import\s+|import\s*\(\s*)['"])@\/lib\/moduix\//g;
const unresolvedAliasRe = /(?:from\s+|import\s+|import\s*\(\s*)['"]@\//;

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

function copyFoundationStyles(includeReset) {
  const skipped = new Set(['variables-ark.css']);
  if (includeReset) {
    skipped.add('tailwind.css');
    skipped.add('tailwind-theme.css');
  } else {
    skipped.add('reset.css');
  }

  cpSync('../foundation/src/styles', 'dist/styles', {
    recursive: true,
    filter: (source) => !skipped.has(basename(source)),
  });
  cpSync('../foundation/src/presets', 'dist/presets', { recursive: true });
}

function build() {
  mkdirSync(staging, { recursive: true });
  try {
    writeFileSync(
      `${staging}/package.json`,
      JSON.stringify({
        type: 'module',
        exports: entries,
        peerDependencies: manifest.peerDependencies,
      }),
    );
    execSync('svelte-package --input ../../src', { cwd: staging, stdio: 'inherit' });

    const output = `${staging}/dist/src`;
    cpSync(`${staging}/dist/types`, output, { recursive: true });
    for (const file of globSync('**/*.{svelte,js,ts}', { cwd: output })) {
      const path = `${output}/${file}`;
      let source = readFileSync(path, 'utf8');
      // Registry files use shadcn aliases. npm consumers need relative imports.
      if (source.includes('@/lib/moduix/')) {
        const internal = relative(dirname(file), 'internal').split(sep).join('/');
        const prefix = internal
          ? `${internal.startsWith('.') ? internal : `./${internal}`}/`
          : './';
        source = source.replace(aliasPrefixRe, `$1${prefix}`);
        writeFileSync(path, source);
      }
      if (unresolvedAliasRe.test(source)) {
        throw new Error(`Unresolved @/ alias in published Svelte file: ${file}`);
      }
      // Keep the declaration names used by existing Svelte consumers.
      if (path.endsWith('.d.svelte.ts')) {
        renameSync(path, path.replace(/\.d\.svelte\.ts$/, '.svelte.d.ts'));
      }
    }

    rmSync('dist', { recursive: true, force: true });
    renameSync(output, 'dist');
    copyFoundationStyles(Boolean(manifest.exports['./reset.css']));
  } finally {
    rmSync(staging, { recursive: true, force: true });
  }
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