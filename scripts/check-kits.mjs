import { spawn, spawnSync } from 'node:child_process';
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const kitsDir = join(rootDir, 'kits');
const builtRegistryDir = join(rootDir, 'website/docs/public/r');
const shadcnEntry = join(rootDir, 'node_modules/shadcn/dist/index.js');

const KIT_CONFIGS = {
  'laravel-php-react': {
    upstream: 'https://github.com/laravel/react-starter-kit.git',
    branch: 'main',
    scaffold: ['laravel', 'new', 'my-app', '--react', '--no-interaction'],
    installMode: 'init-overlay',
    clearPaths: ['resources/js/components/ui'],
    phpSetup: true,
    expectedRegistry: '@moduix-react-tailwind',
    expectedFiles: [
      'components.json',
      'resources/css/app.css',
      'resources/js/lib/moduix/styles/style.css',
      'resources/js/lib/moduix/cn.ts',
      'resources/js/components/ui/button/Button.tsx',
      'resources/js/components/ui/dialog/Dialog.tsx',
      'resources/js/components/ui/pin-input/PinInput.tsx',
      'resources/js/components/ui/placeholder-pattern.tsx',
    ],
    frontendChecks: [
      ['npm', 'run', 'build:ssr'],
      ['npm', 'run', 'types:check'],
      // Run linter without Laravel's 4-space formatter check (`vp check`), which flags
      // 2-space files written by `shadcn init` (`components.json`, `resources/js/lib/moduix/*`).
      ['npx', 'vp', 'lint'],
    ],
    backendCheck: { bin: 'php', args: ['artisan', 'test'] },
  },
  'laravel-php-vue': {
    upstream: 'https://github.com/laravel/vue-starter-kit.git',
    branch: 'main',
    scaffold: ['laravel', 'new', 'my-app', '--vue', '--no-interaction'],
    installMode: 'init-overlay',
    clearPaths: ['resources/js/components/ui'],
    phpSetup: true,
    expectedRegistry: '@moduix-vue-tailwind',
    expectedFiles: [
      'components.json',
      'resources/css/app.css',
      'resources/js/lib/moduix/styles/style.css',
      'resources/js/lib/moduix/cn.ts',
      'resources/js/components/ui/button/Button.vue',
      'resources/js/components/ui/dialog/Dialog.vue',
      'resources/js/components/ui/pin-input/PinInput.vue',
    ],
    frontendChecks: [
      ['npm', 'run', 'build:ssr'],
      ['npm', 'run', 'types:check'],
      ['npx', 'vp', 'lint'],
    ],
    backendCheck: { bin: 'php', args: ['artisan', 'test'] },
  },
  'laravel-php-svelte': {
    upstream: 'https://github.com/laravel/svelte-starter-kit.git',
    branch: 'main',
    scaffold: ['laravel', 'new', 'my-app', '--svelte', '--no-interaction'],
    installMode: 'init-overlay',
    clearPaths: ['resources/js/components/ui'],
    phpSetup: true,
    expectedRegistry: '@moduix-svelte-tailwind',
    expectedFiles: [
      'components.json',
      'resources/css/app.css',
      'resources/js/lib/moduix/styles/style.css',
      'resources/js/lib/moduix/cn.ts',
      'resources/js/components/ui/button/Button.svelte',
      'resources/js/components/ui/dialog/Dialog.svelte',
      'resources/js/components/ui/pin-input/PinInput.svelte',
    ],
    frontendChecks: [
      ['npm', 'run', 'build:ssr'],
      ['npm', 'run', 'types:check'],
      ['npx', 'vp', 'lint'],
    ],
    backendCheck: { bin: 'php', args: ['artisan', 'test'] },
  },
  'laravel-rust-react': {
    upstream: 'https://github.com/laravel/rust.git',
    branch: '0.x',
    scaffold: ['laravel', 'new', 'my-app', '--rust'],
    installMode: 'init',
    expectedRegistry: '@moduix-react-tailwind',
    expectedFiles: [
      'components.json',
      'resources/css/app.css',
      'resources/js/lib/moduix/styles/style.css',
      'resources/js/lib/moduix/cn.ts',
      'resources/js/components/ui/button/Button.tsx',
      'resources/js/components/ui/dialog/Dialog.tsx',
    ],
    frontendChecks: [
      ['npm', 'run', 'build:ssr'],
      ['npm', 'run', 'types:check'],
    ],
    backendCheck: { bin: 'cargo', args: ['check'] },
  },
  'laravel-go-react': {
    upstream: 'https://github.com/laravel/go.git',
    branch: '0.x',
    scaffold: ['laravel', 'new', 'my-app', '--go'],
    installMode: 'init',
    expectedRegistry: '@moduix-react-tailwind',
    expectedFiles: [
      'components.json',
      'resources/css/app.css',
      'resources/js/lib/moduix/styles/style.css',
      'resources/js/lib/moduix/cn.ts',
      'resources/js/components/ui/button/Button.tsx',
      'resources/js/components/ui/dialog/Dialog.tsx',
    ],
    frontendChecks: [
      ['npm', 'run', 'build:ssr'],
      ['npm', 'run', 'types:check'],
    ],
    backendCheck: { bin: 'go', args: ['build', './...'] },
  },
  'adonis-react': {
    upstream: 'https://github.com/adonisjs/starter-kits.git',
    branch: 'main',
    upstreamSubdir: 'inertia-react',
    scaffold: [
      'npx',
      '--yes',
      'create-adonisjs@latest',
      'my-app',
      '-K=react',
      '--pkg=npm',
      '--skip-migrations',
    ],
    installMode: 'overlay-add',
    expectedRegistry: '@moduix-react',
    expectedFiles: [
      'components.json',
      'inertia/css/moduix.css',
      'inertia/app.tsx',
      'inertia/lib/moduix/styles/style.css',
      'inertia/components/ui/button/Button.tsx',
      'inertia/components/ui/button/Button.module.css',
      'inertia/components/ui/dialog/Dialog.tsx',
    ],
    frontendChecks: [
      ['npm', 'run', 'typecheck'],
      ['npm', 'run', 'build'],
    ],
  },
  'adonis-vue': {
    upstream: 'https://github.com/adonisjs/starter-kits.git',
    branch: 'main',
    upstreamSubdir: 'inertia-vue',
    scaffold: [
      'npx',
      '--yes',
      'create-adonisjs@latest',
      'my-app',
      '-K=vue',
      '--pkg=npm',
      '--skip-migrations',
    ],
    installMode: 'overlay-add',
    expectedRegistry: '@moduix-vue',
    expectedFiles: [
      'components.json',
      'inertia/css/moduix.css',
      'inertia/app.ts',
      'inertia/lib/moduix/styles/style.css',
      'inertia/components/ui/button/Button.vue',
      'inertia/components/ui/button/Button.module.css',
      'inertia/components/ui/dialog/Dialog.vue',
    ],
    frontendChecks: [
      ['npm', 'run', 'typecheck'],
      ['npm', 'run', 'build'],
    ],
  },
};

function run(command, args, options = {}) {
  console.log(`$ ${command} ${args.join(' ')}`);
  return new Promise((resolvePromise, reject) => {
    const child = spawn(command, args, {
      stdio: ['ignore', 'inherit', 'inherit'],
      ...options,
    });
    child.on('error', reject);
    child.on('close', (code) => {
      if (code !== 0) {
        reject(new Error(`Command failed (${code}): ${command} ${args.join(' ')}`));
        return;
      }
      resolvePromise();
    });
  });
}

function hasCommand(bin) {
  const result = spawnSync('which', [bin], { stdio: 'ignore' });
  return result.status === 0;
}

function rewriteRegistryUrls(dir, baseUrl) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      rewriteRegistryUrls(fullPath, baseUrl);
    } else if (entry.isFile() && extname(entry.name) === '.json') {
      const content = readFileSync(fullPath, 'utf8');
      if (content.includes('https://moduix.dev/r/')) {
        writeFileSync(fullPath, content.replaceAll('https://moduix.dev/r/', `${baseUrl}/r/`));
      }
    }
  }
}

function startRegistryServer(publicDir) {
  return new Promise((resolvePromise, reject) => {
    const server = createServer((req, res) => {
      const urlPath = (req.url ?? '/').split('?')[0];
      const filePath = join(publicDir, urlPath);
      if (!filePath.startsWith(publicDir) || !existsSync(filePath)) {
        res.statusCode = 404;
        res.end('Not found');
        return;
      }
      res.setHeader('content-type', 'application/json; charset=utf-8');
      res.end(readFileSync(filePath));
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      if (!address || typeof address === 'string') {
        reject(new Error('Failed to bind local registry server'));
        return;
      }
      resolvePromise({ server, baseUrl: `http://127.0.0.1:${address.port}` });
    });
  });
}

function verifyInstalledKit(kitName, item, appDir, config) {
  const failures = [];

  for (const file of item.files ?? []) {
    const targetRel = file.target.replace(/^~\//, '');
    const targetPath = join(appDir, targetRel);
    const sourcePath = join(kitsDir, file.path);
    if (!existsSync(targetPath)) {
      failures.push(`missing file: ${targetRel}`);
      continue;
    }
    if (!readFileSync(targetPath).equals(readFileSync(sourcePath))) {
      failures.push(`file differs from source: ${targetRel}`);
    }
  }

  for (const relPath of config.expectedFiles) {
    if (!existsSync(join(appDir, relPath))) {
      failures.push(`missing expected file: ${relPath}`);
    }
  }

  const componentsConfig = JSON.parse(readFileSync(join(appDir, 'components.json'), 'utf8'));
  if (!componentsConfig.registries?.[config.expectedRegistry]) {
    failures.push(`components.json missing ${config.expectedRegistry} registry`);
  }

  const pkg = JSON.parse(readFileSync(join(appDir, 'package.json'), 'utf8'));
  const allDeps = { ...pkg.dependencies, ...pkg.devDependencies };
  for (const dep of [...(item.dependencies ?? []), ...(item.devDependencies ?? [])]) {
    const idx = dep.lastIndexOf('@');
    const name = idx > 0 ? dep.slice(0, idx) : dep;
    if (!allDeps[name]) {
      failures.push(`missing dependency: ${name}`);
    }
  }

  if (failures.length > 0) {
    throw new Error(`${kitName} verification failed:\n- ${failures.join('\n- ')}`);
  }

  console.log(`${kitName}: installed files, config, and dependencies verified`);
}

async function main() {
  const args = process.argv.slice(2);
  const useScaffold = args.includes('--scaffold');
  const requireBackend = args.includes('--backend');
  const selectedKits = args.filter((arg) => !arg.startsWith('--'));

  if (!existsSync(join(builtRegistryDir, 'kits'))) {
    throw new Error(
      'Built registry not found at website/docs/public/r/kits. Run `pnpm run build:registry` first.',
    );
  }

  const registry = JSON.parse(readFileSync(join(kitsDir, 'registry.json'), 'utf8'));
  const kitsToRun = selectedKits.length > 0 ? selectedKits : Object.keys(KIT_CONFIGS);

  for (const kit of kitsToRun) {
    if (!KIT_CONFIGS[kit]) {
      throw new Error(`Unknown kit "${kit}". Known kits: ${Object.keys(KIT_CONFIGS).join(', ')}`);
    }
  }

  const tempRoot = mkdtempSync(join(tmpdir(), 'moduix-kits-'));
  const servedPublicDir = join(tempRoot, 'public');
  cpSync(builtRegistryDir, join(servedPublicDir, 'r'), { recursive: true });

  const { server, baseUrl } = await startRegistryServer(servedPublicDir);
  rewriteRegistryUrls(join(servedPublicDir, 'r'), baseUrl);

  try {
    for (const kitName of kitsToRun) {
      const config = KIT_CONFIGS[kitName];
      const item = registry.items.find((entry) => entry.name === kitName);
      if (!item) throw new Error(`Kit "${kitName}" not found in kits/registry.json`);

      console.log(`\n=== Checking kit: ${kitName} ===`);
      const kitWorkDir = join(tempRoot, 'apps', kitName);
      const appDir = join(kitWorkDir, 'my-app');
      mkdirSync(kitWorkDir, { recursive: true });

      if (useScaffold) {
        const [bin, ...scaffoldArgs] = config.scaffold;
        await run(bin, scaffoldArgs, { cwd: kitWorkDir });
      } else if (config.upstreamSubdir) {
        const cloneDir = join(kitWorkDir, 'upstream');
        await run(
          'git',
          ['clone', '--quiet', '--depth=1', '--branch', config.branch, config.upstream, 'upstream'],
          { cwd: kitWorkDir },
        );
        cpSync(join(cloneDir, config.upstreamSubdir), appDir, { recursive: true });
      } else {
        await run(
          'git',
          ['clone', '--quiet', '--depth=1', '--branch', config.branch, config.upstream, 'my-app'],
          { cwd: kitWorkDir },
        );
      }

      if (!existsSync(join(appDir, 'node_modules'))) {
        await run('npm', ['install'], { cwd: appDir });
      }

      if (config.clearPaths) {
        for (const relPath of config.clearPaths) {
          rmSync(join(appDir, relPath), { recursive: true, force: true });
        }
      }

      if (config.installMode === 'overlay-add') {
        cpSync(join(kitsDir, kitName), appDir, { recursive: true, force: true });
        const componentsJsonPath = join(appDir, 'components.json');
        const componentsJson = readFileSync(componentsJsonPath, 'utf8').replaceAll(
          'https://moduix.dev/r/',
          `${baseUrl}/r/`,
        );
        writeFileSync(componentsJsonPath, componentsJson);
        await run(
          process.execPath,
          [shadcnEntry, 'add', `${baseUrl}/r/kits/${kitName}.json`, '--overwrite', '--yes'],
          {
            cwd: appDir,
          },
        );
      } else {
        await run(
          process.execPath,
          [
            shadcnEntry,
            'init',
            `${baseUrl}/r/kits/${kitName}.json`,
            '--force',
            '--yes',
            '--no-reinstall',
          ],
          {
            cwd: appDir,
          },
        );
        if (config.installMode === 'init-overlay') {
          cpSync(join(kitsDir, kitName), appDir, { recursive: true, force: true });
        }
      }

      verifyInstalledKit(kitName, item, appDir, config);

      let skipPhpDependentChecks = false;
      if (config.phpSetup) {
        const hasPhp = hasCommand('php') && hasCommand('composer');
        if (!hasPhp) {
          if (requireBackend) {
            throw new Error('Required backend binaries not found: php and composer');
          }
          console.log(
            `${kitName}: skipping PHP-dependent checks (php/composer not installed locally)`,
          );
          skipPhpDependentChecks = true;
        } else if (!existsSync(join(appDir, 'vendor'))) {
          await run('composer', ['install', '--no-interaction'], { cwd: appDir });
          const envPath = join(appDir, '.env');
          const envExamplePath = join(appDir, '.env.example');
          if (!existsSync(envPath) && existsSync(envExamplePath)) {
            cpSync(envExamplePath, envPath);
          }
          const sqlitePath = join(appDir, 'database/database.sqlite');
          if (!existsSync(sqlitePath)) {
            writeFileSync(sqlitePath, '');
          }
          await run('php', ['artisan', 'key:generate', '--ansi'], { cwd: appDir });
          await run('php', ['artisan', 'migrate', '--force', '--ansi'], { cwd: appDir });
        }
        if (!skipPhpDependentChecks) {
          await run('php', ['artisan', 'wayfinder:generate', '--with-form', '--no-interaction'], {
            cwd: appDir,
          });
        }
      }

      if (!skipPhpDependentChecks) {
        for (const [cmd, ...cmdArgs] of config.frontendChecks) {
          await run(cmd, cmdArgs, { cwd: appDir });
        }
      }

      if (config.backendCheck && !skipPhpDependentChecks) {
        const available = hasCommand(config.backendCheck.bin);
        if (available) {
          await run(config.backendCheck.bin, config.backendCheck.args, { cwd: appDir });
        } else if (requireBackend) {
          throw new Error(`Required backend binary not found: ${config.backendCheck.bin}`);
        } else {
          console.log(
            `${kitName}: skipping backend check (${config.backendCheck.bin} not installed locally)`,
          );
        }
      }
    }
  } finally {
    await new Promise((resolveClose) => server.close(resolveClose));
    rmSync(tempRoot, { recursive: true, force: true });
  }
}

await main();