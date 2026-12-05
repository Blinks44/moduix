import {
  SegmentGroup,
  SegmentGroupIndicator,
  SegmentGroupItems,
} from '@moduix/react/segment-group';
import { useI18n } from '@rspress/core/runtime';
import { CodeBlockRuntime, Link, PackageManagerTabs, Tab, Tabs } from '@rspress/core/theme';
import { ArrowRight, ArrowUpRight, Check, Rocket } from 'lucide-react';
import { useExampleSelection } from '@/components/mdx/example-panel';
import { useLocalizedPath } from '@/utils/localized-path';
import styles from './starters.module.css';

const starters = [
  { framework: 'react', title: 'React' },
  { framework: 'solid', title: 'Solid' },
  { framework: 'vue', title: 'Vue' },
  { framework: 'svelte', title: 'Svelte' },
] as const;

const stylingItems = [
  { value: 'css-modules', label: 'CSS Modules' },
  { value: 'tailwind', label: 'Tailwind CSS' },
];

function starterSlug(framework: string, isTailwind: boolean) {
  return isTailwind ? `${framework}-vite-tailwind` : `${framework}-vite`;
}

function StarterEntry() {
  const t = useI18n<typeof import('i18n')>();
  const href = useLocalizedPath('/docs/starters');

  return (
    <aside className={`rp-not-doc ${styles.entry}`}>
      <span className={styles.iconTile}>
        <Rocket aria-hidden="true" />
      </span>
      <div className={styles.entryText}>
        <strong>{t('starterEntryTitle')}</strong>
        <p>{t('starterEntryDescription')}</p>
      </div>
      <Link href={href} className={styles.button}>
        {t('starterBrowse')}
        <ArrowRight aria-hidden="true" />
      </Link>
    </aside>
  );
}

function StarterCards() {
  const t = useI18n<typeof import('i18n')>();
  const { styling, selectStyling } = useExampleSelection();
  const isTailwind = styling.value === 'tailwind';
  const meta = isTailwind
    ? 'TypeScript · Tailwind CSS v4 · Vite'
    : 'TypeScript · CSS Modules · Vite';

  return (
    <div className="rp-not-doc">
      <div className={styles.stylingBar}>
        <SegmentGroup
          aria-label="Starter styling"
          value={styling.value}
          onValueChange={(details) => {
            if (details.value === 'css-modules' || details.value === 'tailwind') {
              selectStyling(details.value);
            }
          }}
        >
          <SegmentGroupIndicator />
          <SegmentGroupItems items={stylingItems} />
        </SegmentGroup>
      </div>
      <div className={styles.cards}>
        {starters.map(({ framework, title }) => {
          const slug = starterSlug(framework, isTailwind);
          return (
            <article className={styles.card} key={framework}>
              <div className={styles.preview}>
                <img src={`/starters/${framework}.png`} alt="" width="1280" height="800" />
              </div>
              <div className={styles.cardBody}>
                <strong className={styles.title} data-framework={framework}>
                  {title}
                </strong>
                <p className={styles.meta}>{meta}</p>
                <div className={styles.actions}>
                  <a
                    className={styles.button}
                    href={`https://stackblitz.com/github/Blinks44/moduix/tree/main/starters/${slug}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t('starterOpen')}
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                  <a
                    className={styles.button}
                    href={`https://github.com/Blinks44/moduix/tree/main/starters/${slug}`}
                    aria-label={`${title} · GitHub`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className={styles.github} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function StarterCopy() {
  const { styling } = useExampleSelection();
  const isTailwind = styling.value === 'tailwind';

  if (import.meta.env.SSG_MD) {
    return (
      <>
        {starters.map(
          ({ framework, title }) =>
            `\n<!-- moduix-fw:${framework} -->\n**${title}**\n\nCSS Modules:\n\`\`\`bash\npnpm dlx giget@latest gh:Blinks44/moduix/starters/${framework}-vite my-app\n\`\`\`\n\nTailwind CSS v4:\n\`\`\`bash\npnpm dlx giget@latest gh:Blinks44/moduix/starters/${framework}-vite-tailwind my-app\n\`\`\`\n<!-- /moduix-fw -->\n`,
        )}
      </>
    );
  }

  return (
    <Tabs groupId="framework">
      {starters.map(({ framework, title }) => (
        <Tab key={framework} label={title} value={framework}>
          <PackageManagerTabs
            command={`giget@latest gh:Blinks44/moduix/starters/${starterSlug(framework, isTailwind)} my-app`}
            dlx
          />
        </Tab>
      ))}
    </Tabs>
  );
}

function StarterInstall() {
  return (
    <PackageManagerTabs
      command={{
        npm: 'cd my-app\nnpm install\nnpm run dev',
        yarn: 'cd my-app\nyarn install\nyarn dev',
        pnpm: 'cd my-app\npnpm install\npnpm dev',
        bun: 'cd my-app\nbun install\nbun run dev',
        deno: 'cd my-app\ndeno install\ndeno task dev',
      }}
    />
  );
}

function StarterContents() {
  const t = useI18n<typeof import('i18n')>();
  const { framework, styling } = useExampleSelection();
  const sfc = framework.value === 'vue' || framework.value === 'svelte';
  const extension = sfc ? framework.value : 'tsx';
  const entry = sfc ? 'ts' : 'tsx';
  const isTailwind = styling.value === 'tailwind';
  const mainNote = isTailwind ? 'font and styles entry' : 'reset, foundation, Calm';
  const stylesNote = isTailwind ? 'foundation, Tailwind v4, @source' : 'layout and #app-root';
  const navFile = sfc ? `\n    AppNavigation.${extension}` : '';
  const mainFile = `main.${entry}`.padEnd(16);
  const appFile = `App.${extension}`.padEnd(16);
  const tree = `index.html\npackage.json\nvite.config.ts\nsrc/\n  ${mainFile}// ${mainNote}\n  ${appFile}// app state and pages\n  data.ts         // sample projects\n  styles.css      // ${stylesNote}\n  components/${navFile}\n    AppShell.${extension}\n    ProjectTable.${extension}\n    ProjectDialog.${extension}`;

  return (
    <div className={styles.contents}>
      <CodeBlockRuntime lang="text" title="my-app" code={tree} />
      <div>
        <strong>{t('starterIncluded')}</strong>
        <ul className={styles.features}>
          {(
            [
              'starterFeatureShell',
              'starterFeatureTable',
              'starterFeatureDialog',
              'starterFeatureUndo',
              'starterFeatureTheme',
              'starterFeatureIsolation',
            ] as const
          ).map((key) => (
            <li key={key}>
              <Check aria-hidden="true" />
              {t(key)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const laravelKits = [
  {
    id: 'laravel-rust-react',
    backend: 'rust',
    label: 'Laravel Rust',
    title: 'Laravel Rust + React',
    meta: 'Rust · Inertia · React · Tailwind CSS v4',
    scaffold: 'laravel new my-app --rust\ncd my-app',
    registryUrl: 'https://moduix.dev/r/kits/laravel-rust-react.json',
    sourceUrl: 'https://github.com/Blinks44/moduix/tree/main/kits/laravel-rust-react',
  },
  {
    id: 'laravel-go-react',
    backend: 'go',
    label: 'Laravel Go',
    title: 'Laravel Go + React',
    meta: 'Go · Inertia · React · Tailwind CSS v4',
    scaffold: 'laravel new my-app --go\ncd my-app',
    registryUrl: 'https://moduix.dev/r/kits/laravel-go-react.json',
    sourceUrl: 'https://github.com/Blinks44/moduix/tree/main/kits/laravel-go-react',
  },
] as const;

const adonisKits = [
  {
    id: 'adonis-react',
    backend: 'adonis',
    label: 'React',
    title: 'AdonisJS + React',
    meta: 'AdonisJS v7 · Inertia · React · CSS Modules',
    kitFlag: 'react',
    namespace: '@moduix-react',
    overlayRepo: 'gh:Blinks44/moduix/kits/adonis-react',
    registryUrl: 'https://moduix.dev/r/kits/adonis-react.json',
    sourceUrl: 'https://github.com/Blinks44/moduix/tree/main/kits/adonis-react',
  },
  {
    id: 'adonis-vue',
    backend: 'adonis',
    label: 'Vue',
    title: 'AdonisJS + Vue',
    meta: 'AdonisJS v7 · Inertia · Vue · CSS Modules',
    kitFlag: 'vue',
    namespace: '@moduix-vue',
    overlayRepo: 'gh:Blinks44/moduix/kits/adonis-vue',
    registryUrl: 'https://moduix.dev/r/kits/adonis-vue.json',
    sourceUrl: 'https://github.com/Blinks44/moduix/tree/main/kits/adonis-vue',
  },
] as const;

const fullStackKits = [...laravelKits, ...adonisKits] as const;

function FullStackKitCards() {
  return (
    <div className="rp-not-doc">
      <div className={styles.cards}>
        {fullStackKits.map(({ id, backend, title, meta, registryUrl, sourceUrl }) => (
          <article className={styles.card} key={id}>
            <div className={styles.kitCardBody}>
              <strong className={styles.title} data-framework={backend}>
                {title}
              </strong>
              <p className={styles.meta}>{meta}</p>
              <div className={styles.actions}>
                <a className={styles.button} href={registryUrl} target="_blank" rel="noreferrer">
                  Registry JSON
                  <ArrowUpRight aria-hidden="true" />
                </a>
                <a
                  className={styles.button}
                  href={sourceUrl}
                  aria-label={`${title} · GitHub`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className={styles.github} aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function FullStackKitScaffold() {
  if (import.meta.env.SSG_MD) {
    return (
      <>
        {laravelKits.map(
          ({ label, scaffold }) => `\n**${label}**\n\n\`\`\`bash\n${scaffold}\n\`\`\`\n`,
        )}
      </>
    );
  }

  return (
    <Tabs groupId="laravel-kit">
      {laravelKits.map(({ id, label, scaffold }) => (
        <Tab key={id} label={label} value={id}>
          <CodeBlockRuntime lang="bash" code={scaffold} />
        </Tab>
      ))}
    </Tabs>
  );
}

function FullStackKitInstall() {
  if (import.meta.env.SSG_MD) {
    return (
      <>
        {laravelKits.map(
          ({ label, registryUrl }) =>
            `\n**${label}**\n\n\`\`\`bash\npnpm dlx shadcn@latest init ${registryUrl}\n\`\`\`\n`,
        )}
      </>
    );
  }

  return (
    <Tabs groupId="laravel-kit">
      {laravelKits.map(({ id, label, registryUrl }) => (
        <Tab key={id} label={label} value={id}>
          <PackageManagerTabs command={`shadcn@latest init ${registryUrl}`} dlx />
        </Tab>
      ))}
    </Tabs>
  );
}

function AdonisKitScaffold() {
  if (import.meta.env.SSG_MD) {
    return (
      <>
        {adonisKits.map(
          ({ label, kitFlag }) =>
            `\n**AdonisJS + ${label}**\n\n\`\`\`bash\npnpm dlx create-adonisjs@latest my-app -K=${kitFlag}\ncd my-app\n\`\`\`\n`,
        )}
      </>
    );
  }

  return (
    <Tabs groupId="adonis-kit">
      {adonisKits.map(({ id, label, kitFlag }) => (
        <Tab key={id} label={label} value={id}>
          <PackageManagerTabs
            command={{
              npm: `npx create-adonisjs@latest my-app -K=${kitFlag}\ncd my-app`,
              pnpm: `pnpm dlx create-adonisjs@latest my-app -K=${kitFlag}\ncd my-app`,
              yarn: `yarn dlx create-adonisjs@latest my-app -K=${kitFlag}\ncd my-app`,
              bun: `bunx create-adonisjs@latest my-app -K=${kitFlag}\ncd my-app`,
            }}
          />
        </Tab>
      ))}
    </Tabs>
  );
}

function AdonisKitOverlay() {
  if (import.meta.env.SSG_MD) {
    return (
      <>
        {adonisKits.map(
          ({ label, overlayRepo }) =>
            `\n**AdonisJS + ${label}**\n\n\`\`\`bash\npnpm dlx giget@latest ${overlayRepo} . --force\n\`\`\`\n`,
        )}
      </>
    );
  }

  return (
    <Tabs groupId="adonis-kit">
      {adonisKits.map(({ id, label, overlayRepo }) => (
        <Tab key={id} label={label} value={id}>
          <PackageManagerTabs command={`giget@latest ${overlayRepo} . --force`} dlx />
        </Tab>
      ))}
    </Tabs>
  );
}

function AdonisKitInstall() {
  if (import.meta.env.SSG_MD) {
    return (
      <>
        {adonisKits.map(
          ({ label, registryUrl }) =>
            `\n**AdonisJS + ${label}**\n\n\`\`\`bash\npnpm dlx shadcn@latest add ${registryUrl} --overwrite --yes\n\`\`\`\n`,
        )}
      </>
    );
  }

  return (
    <Tabs groupId="adonis-kit">
      {adonisKits.map(({ id, label, registryUrl }) => (
        <Tab key={id} label={label} value={id}>
          <PackageManagerTabs command={`shadcn@latest add ${registryUrl} --overwrite --yes`} dlx />
        </Tab>
      ))}
    </Tabs>
  );
}

function AdonisKitAddMore() {
  if (import.meta.env.SSG_MD) {
    return (
      <>
        {adonisKits.map(
          ({ label, namespace }) =>
            `\n**AdonisJS + ${label}**\n\n\`\`\`bash\npnpm dlx shadcn@latest add ${namespace}/tabs\n\`\`\`\n`,
        )}
      </>
    );
  }

  return (
    <Tabs groupId="adonis-kit">
      {adonisKits.map(({ id, label, namespace }) => (
        <Tab key={id} label={label} value={id}>
          <PackageManagerTabs command={`shadcn@latest add ${namespace}/tabs`} dlx />
        </Tab>
      ))}
    </Tabs>
  );
}

export {
  AdonisKitAddMore,
  AdonisKitInstall,
  AdonisKitOverlay,
  AdonisKitScaffold,
  FullStackKitCards,
  FullStackKitInstall,
  FullStackKitScaffold,
  StarterCards,
  StarterContents,
  StarterCopy,
  StarterEntry,
  StarterInstall,
};