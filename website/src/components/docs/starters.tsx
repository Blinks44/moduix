import {
  SegmentGroup,
  SegmentGroupIndicator,
  SegmentGroupItem,
  SegmentGroupItemHiddenInput,
  SegmentGroupItemText,
  SegmentGroupItems,
} from '@moduix/react/segment-group';
import { useI18n } from '@rspress/core/runtime';
import { CodeBlockRuntime, Link, PackageManagerTabs } from '@rspress/core/theme';
import { ArrowRight, ArrowUpRight, Check, Rocket } from 'lucide-react';
import { useEffect, useState, type ComponentType, type SVGProps } from 'react';
import { useExampleSelection } from '@/components/mdx/example-panel';
import { useLocalizedPath } from '@/utils/localized-path';
import {
  AdonisIcon,
  CssModulesIcon,
  GoIcon,
  LaravelIcon,
  PhpIcon,
  ReactIcon,
  RustIcon,
  SolidIcon,
  SvelteIcon,
  TailwindIcon,
  ViteIcon,
  VueIcon,
} from './starter-icons';
import styles from './starters.module.css';

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;
type ViteFramework = 'react' | 'solid' | 'vue' | 'svelte';
type Styling = 'css-modules' | 'tailwind';
type LaravelBackend = 'php' | 'rust' | 'go';
type LaravelPhpFramework = 'react' | 'vue' | 'svelte';
type AdonisFramework = 'react' | 'vue';

const starters: ReadonlyArray<{
  framework: ViteFramework;
  title: string;
  Icon: IconComponent;
}> = [
  { framework: 'react', title: 'React', Icon: ReactIcon },
  { framework: 'solid', title: 'Solid', Icon: SolidIcon },
  { framework: 'vue', title: 'Vue', Icon: VueIcon },
  { framework: 'svelte', title: 'Svelte', Icon: SvelteIcon },
];

const stylingOptions: ReadonlyArray<{
  value: Styling;
  label: string;
  Icon: IconComponent;
}> = [
  { value: 'css-modules', label: 'CSS Modules', Icon: CssModulesIcon },
  { value: 'tailwind', label: 'Tailwind CSS', Icon: TailwindIcon },
];

const stylingItems = stylingOptions.map(({ value, label }) => ({ value, label }));

const starterKitComponents =
  'Alert, Avatar, Badge, Breadcrumbs, Button, Card, Checkbox, Collapsible, Dialog, Drawer, Field, Input, Menu, NavigationMenu, Select, Separator, Sidebar, Skeleton, Spinner, Toast, Toggle, ToggleGroup, and Tooltip';

const laravelPhpStarterKitComponents =
  'Alert, Avatar, Badge, Breadcrumbs, Button, Card, Checkbox, Collapsible, Dialog, Drawer, Field, Input, Menu, NavigationMenu, PinInput, Select, Separator, Sidebar, Skeleton, Spinner, Toast, Toggle, ToggleGroup, and Tooltip';

const laravelBackends: ReadonlyArray<{
  backend: LaravelBackend;
  label: string;
  Icon: IconComponent;
}> = [
  { backend: 'php', label: 'PHP', Icon: PhpIcon },
  { backend: 'rust', label: 'Rust', Icon: RustIcon },
  { backend: 'go', label: 'Go', Icon: GoIcon },
];

const laravelPhpFrameworks: ReadonlyArray<{
  framework: LaravelPhpFramework;
  label: string;
  Icon: IconComponent;
}> = [
  { framework: 'react', label: 'React', Icon: ReactIcon },
  { framework: 'vue', label: 'Vue', Icon: VueIcon },
  { framework: 'svelte', label: 'Svelte', Icon: SvelteIcon },
];

type LaravelKit = {
  id: string;
  backend: LaravelBackend;
  framework: LaravelPhpFramework;
  backendLabel: string;
  frameworkLabel: string;
  title: string;
  meta: string;
  summary: string;
  scaffold: string;
  namespace: string;
  overlayRepo?: string;
  componentCount: number;
  componentsList: string;
  registryUrl: string;
  sourceUrl: string;
  BackendIcon: IconComponent;
  FrameworkIcon: IconComponent;
};

const laravelKits: ReadonlyArray<LaravelKit> = [
  {
    id: 'laravel-php-react',
    backend: 'php',
    framework: 'react',
    backendLabel: 'PHP',
    frameworkLabel: 'React',
    title: 'Laravel PHP + React',
    meta: 'PHP · Inertia · React · Tailwind CSS v4',
    summary:
      'Replaces the official Laravel React starter UI with moduix Tailwind CSS v4 tokens, 24 components, and adapted auth, dashboard, and settings pages.',
    scaffold: 'laravel new my-app --react\ncd my-app',
    namespace: '@moduix-react-tailwind',
    overlayRepo: 'gh:Blinks44/moduix/kits/laravel-php-react',
    componentCount: 24,
    componentsList: laravelPhpStarterKitComponents,
    registryUrl: 'https://moduix.dev/r/kits/laravel-php-react.json',
    sourceUrl: 'https://github.com/Blinks44/moduix/tree/main/kits/laravel-php-react',
    BackendIcon: PhpIcon,
    FrameworkIcon: ReactIcon,
  },
  {
    id: 'laravel-php-vue',
    backend: 'php',
    framework: 'vue',
    backendLabel: 'PHP',
    frameworkLabel: 'Vue',
    title: 'Laravel PHP + Vue',
    meta: 'PHP · Inertia · Vue · Tailwind CSS v4',
    summary:
      'Replaces the official Laravel Vue starter UI with moduix Tailwind CSS v4 tokens, 24 components, and adapted auth, dashboard, and settings pages.',
    scaffold: 'laravel new my-app --vue\ncd my-app',
    namespace: '@moduix-vue-tailwind',
    overlayRepo: 'gh:Blinks44/moduix/kits/laravel-php-vue',
    componentCount: 24,
    componentsList: laravelPhpStarterKitComponents,
    registryUrl: 'https://moduix.dev/r/kits/laravel-php-vue.json',
    sourceUrl: 'https://github.com/Blinks44/moduix/tree/main/kits/laravel-php-vue',
    BackendIcon: PhpIcon,
    FrameworkIcon: VueIcon,
  },
  {
    id: 'laravel-php-svelte',
    backend: 'php',
    framework: 'svelte',
    backendLabel: 'PHP',
    frameworkLabel: 'Svelte',
    title: 'Laravel PHP + Svelte',
    meta: 'PHP · Inertia · Svelte · Tailwind CSS v4',
    summary:
      'Replaces the official Laravel Svelte starter UI with moduix Tailwind CSS v4 tokens, 24 components, and adapted auth, dashboard, and settings pages.',
    scaffold: 'laravel new my-app --svelte\ncd my-app',
    namespace: '@moduix-svelte-tailwind',
    overlayRepo: 'gh:Blinks44/moduix/kits/laravel-php-svelte',
    componentCount: 24,
    componentsList: laravelPhpStarterKitComponents,
    registryUrl: 'https://moduix.dev/r/kits/laravel-php-svelte.json',
    sourceUrl: 'https://github.com/Blinks44/moduix/tree/main/kits/laravel-php-svelte',
    BackendIcon: PhpIcon,
    FrameworkIcon: SvelteIcon,
  },
  {
    id: 'laravel-rust-react',
    backend: 'rust',
    framework: 'react',
    backendLabel: 'Rust',
    frameworkLabel: 'React',
    title: 'Laravel Rust + React',
    meta: 'Rust · Inertia · React · Tailwind CSS v4',
    summary:
      'Applies moduix Tailwind CSS v4 tokens and 23 starter components on top of the official Laravel Rust starter.',
    scaffold: 'laravel new my-app --rust\ncd my-app',
    namespace: '@moduix-react-tailwind',
    componentCount: 23,
    componentsList: starterKitComponents,
    registryUrl: 'https://moduix.dev/r/kits/laravel-rust-react.json',
    sourceUrl: 'https://github.com/Blinks44/moduix/tree/main/kits/laravel-rust-react',
    BackendIcon: RustIcon,
    FrameworkIcon: ReactIcon,
  },
  {
    id: 'laravel-go-react',
    backend: 'go',
    framework: 'react',
    backendLabel: 'Go',
    frameworkLabel: 'React',
    title: 'Laravel Go + React',
    meta: 'Go · Inertia · React · Tailwind CSS v4',
    summary:
      'Applies moduix Tailwind CSS v4 tokens and 23 starter components on top of the official Laravel Go starter.',
    scaffold: 'laravel new my-app --go\ncd my-app',
    namespace: '@moduix-react-tailwind',
    componentCount: 23,
    componentsList: starterKitComponents,
    registryUrl: 'https://moduix.dev/r/kits/laravel-go-react.json',
    sourceUrl: 'https://github.com/Blinks44/moduix/tree/main/kits/laravel-go-react',
    BackendIcon: GoIcon,
    FrameworkIcon: ReactIcon,
  },
];

const adonisKits: ReadonlyArray<{
  id: string;
  framework: AdonisFramework;
  label: string;
  title: string;
  meta: string;
  summary: string;
  kitFlag: AdonisFramework;
  namespace: string;
  overlayRepo: string;
  registryUrl: string;
  sourceUrl: string;
  Icon: IconComponent;
}> = [
  {
    id: 'adonis-react',
    framework: 'react',
    label: 'React',
    title: 'AdonisJS v7 + React',
    meta: 'AdonisJS v7 · Inertia · React · CSS Modules',
    summary:
      'Adds CSS Modules foundation tokens and 23 starter components on top of the official AdonisJS v7 React starter.',
    kitFlag: 'react',
    namespace: '@moduix-react',
    overlayRepo: 'gh:Blinks44/moduix/kits/adonis-react',
    registryUrl: 'https://moduix.dev/r/kits/adonis-react.json',
    sourceUrl: 'https://github.com/Blinks44/moduix/tree/main/kits/adonis-react',
    Icon: ReactIcon,
  },
  {
    id: 'adonis-vue',
    framework: 'vue',
    label: 'Vue',
    title: 'AdonisJS v7 + Vue',
    meta: 'AdonisJS v7 · Inertia · Vue · CSS Modules',
    summary:
      'Adds CSS Modules foundation tokens and 23 starter components on top of the official AdonisJS v7 Vue starter.',
    kitFlag: 'vue',
    namespace: '@moduix-vue',
    overlayRepo: 'gh:Blinks44/moduix/kits/adonis-vue',
    registryUrl: 'https://moduix.dev/r/kits/adonis-vue.json',
    sourceUrl: 'https://github.com/Blinks44/moduix/tree/main/kits/adonis-vue',
    Icon: VueIcon,
  },
];

function starterSlug(framework: string, isTailwind: boolean) {
  return isTailwind ? `${framework}-vite-tailwind` : `${framework}-vite`;
}

function updateQueryParams(params: Record<string, string>) {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  url.search = new URLSearchParams(params).toString();
  window.history.replaceState(null, '', url.toString());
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

const platformCards: ReadonlyArray<{
  slug: string;
  title: string;
  meta: string;
  description: string;
  Icon: IconComponent;
}> = [
  {
    slug: '/docs/starters/vite',
    title: 'Vite',
    meta: 'React · Solid · Vue · Svelte · CSS Modules or Tailwind CSS v4',
    description:
      'Standalone client-side apps with published npm packages, ready to open in StackBlitz or copy with giget.',
    Icon: ViteIcon,
  },
  {
    slug: '/docs/starters/laravel',
    title: 'Laravel',
    meta: 'PHP · Rust · Go · Inertia · React · Vue · Svelte · Tailwind CSS v4',
    description:
      'Full-stack Tailwind CSS v4 kits for official Laravel PHP (React, Vue, Svelte), Rust, and Go Inertia starters.',
    Icon: LaravelIcon,
  },
  {
    slug: '/docs/starters/adonis',
    title: 'AdonisJS v7',
    meta: 'Inertia · React · Vue · CSS Modules',
    description:
      'Full-stack CSS Modules kits layered onto official AdonisJS v7 Inertia starters with 23 preinstalled components.',
    Icon: AdonisIcon,
  },
];

function StarterPlatforms() {
  if (import.meta.env.SSG_MD) {
    return (
      <>
        {platformCards
          .map((card) => `- [${card.title}](${card.slug}) (${card.meta}): ${card.description}`)
          .join('\n')}
      </>
    );
  }

  return (
    <div className={`rp-not-doc ${styles.platformGrid}`}>
      {platformCards.map(({ slug, title, meta, description, Icon }) => (
        <Link key={slug} href={slug} className={styles.platformCard}>
          <span className={styles.kitIconTile}>
            <Icon className={styles.kitTileSvg} />
          </span>
          <div className={styles.platformCardBody}>
            <div className={styles.platformCardHeader}>
              <strong className={styles.heroTitle}>{title}</strong>
              <ArrowRight className={styles.platformArrow} aria-hidden="true" />
            </div>
            <p className={styles.heroMeta}>{meta}</p>
            <p className={styles.heroDescription}>{description}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

function ViteStarterFlow() {
  const t = useI18n<typeof import('i18n')>();
  const { framework, styling, selectFramework, selectStyling } = useExampleSelection();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramFramework = params.get('framework');
    const paramStyling = params.get('styling');

    if (
      paramFramework === 'react' ||
      paramFramework === 'solid' ||
      paramFramework === 'vue' ||
      paramFramework === 'svelte'
    ) {
      selectFramework(paramFramework);
    }

    if (paramStyling === 'css-modules' || paramStyling === 'tailwind') {
      selectStyling(paramStyling);
    }
  }, []);

  if (import.meta.env.SSG_MD) {
    return (
      <>
        {starters.map(({ framework: fw, title }) =>
          [
            `\n<!-- moduix-fw:${fw} -->`,
            `## Vite (${title})`,
            '',
            'CSS Modules:',
            '```bash',
            `pnpm dlx giget@latest gh:Blinks44/moduix/starters/${fw}-vite my-app`,
            'cd my-app && pnpm install && pnpm dev',
            '```',
            '',
            'Tailwind CSS v4:',
            '```bash',
            `pnpm dlx giget@latest gh:Blinks44/moduix/starters/${fw}-vite-tailwind my-app`,
            'cd my-app && pnpm install && pnpm dev',
            '```',
            '<!-- /moduix-fw -->\n',
          ].join('\n'),
        )}
      </>
    );
  }

  const viteFramework = framework.value as ViteFramework;
  const viteStyling = styling.value as Styling;
  const isTailwind = viteStyling === 'tailwind';
  const activeVite = starters.find((item) => item.framework === viteFramework) ?? starters[0];
  const activeViteSlug = starterSlug(activeVite.framework, isTailwind);

  const handleViteFrameworkChange = (next: ViteFramework) => {
    selectFramework(next);
    updateQueryParams({ framework: next, styling: viteStyling });
  };

  const handleViteStylingChange = (next: Styling) => {
    selectStyling(next);
    updateQueryParams({ framework: viteFramework, styling: next });
  };

  return (
    <div className={`rp-not-doc ${styles.flow}`}>
      <div className={styles.selector} aria-label="Vite starter selector">
        <div className={`${styles.group} ${styles.groupFull}`}>
          <p className={styles.groupLabel}>Framework</p>
          <SegmentGroup
            size="lg"
            value={viteFramework}
            onValueChange={(details) => {
              if (
                details.value === 'react' ||
                details.value === 'solid' ||
                details.value === 'vue' ||
                details.value === 'svelte'
              ) {
                handleViteFrameworkChange(details.value);
              }
            }}
            className={`${styles.segmentGroup} ${styles.frameworkGroup}`}
            aria-label="Framework"
          >
            <SegmentGroupIndicator />
            {starters.map(({ framework: fw, title, Icon }) => (
              <SegmentGroupItem key={fw} value={fw} className={styles.segmentItem}>
                <SegmentGroupItemText className={styles.segmentLabel}>
                  <Icon className={styles.brandIcon} />
                  {title}
                </SegmentGroupItemText>
                <SegmentGroupItemHiddenInput />
              </SegmentGroupItem>
            ))}
          </SegmentGroup>
        </div>

        <div className={`${styles.group} ${styles.groupFull}`}>
          <p className={styles.groupLabel}>Styling</p>
          <SegmentGroup
            size="lg"
            value={viteStyling}
            onValueChange={(details) => {
              if (details.value === 'css-modules' || details.value === 'tailwind') {
                handleViteStylingChange(details.value);
              }
            }}
            className={styles.segmentGroup}
            aria-label="Styling"
          >
            <SegmentGroupIndicator />
            {stylingOptions.map(({ value, label, Icon }) => (
              <SegmentGroupItem key={value} value={value} className={styles.segmentItem}>
                <SegmentGroupItemText className={styles.segmentLabel}>
                  <Icon className={styles.brandIcon} />
                  {label}
                </SegmentGroupItemText>
                <SegmentGroupItemHiddenInput />
              </SegmentGroupItem>
            ))}
          </SegmentGroup>
        </div>
      </div>

      <article className={styles.heroCard}>
        <div className={styles.heroPreview}>
          <img src={`/starters/${activeVite.framework}.png`} alt="" width="1280" height="800" />
        </div>
        <div className={styles.heroBody}>
          <div className={styles.heroTitleRow}>
            <activeVite.Icon className={styles.heroIcon} />
            <strong className={styles.heroTitle}>{activeVite.title} + Vite</strong>
          </div>
          <p className={styles.heroMeta}>
            {isTailwind ? 'TypeScript · Tailwind CSS v4 · Vite' : 'TypeScript · CSS Modules · Vite'}
          </p>
          <p className={styles.heroDescription}>
            Installs published npm packages, follows the system color scheme, and keeps sample data
            in <code>src/data.ts</code>.
          </p>
          <div className={styles.heroActions}>
            <a
              className={styles.button}
              href={`https://stackblitz.com/github/Blinks44/moduix/tree/main/starters/${activeViteSlug}`}
              target="_blank"
              rel="noreferrer"
            >
              {t('starterOpen')}
              <ArrowUpRight aria-hidden="true" />
            </a>
            <a
              className={styles.button}
              href={`https://github.com/Blinks44/moduix/tree/main/starters/${activeViteSlug}`}
              aria-label={`${activeVite.title} · GitHub`}
              target="_blank"
              rel="noreferrer"
            >
              <span className={styles.github} aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>

      <ol className={styles.steps}>
        <li className={styles.step}>
          <span className={styles.stepNumber}>1</span>
          <div className={styles.stepBody}>
            <h3 className={styles.stepTitle}>Copy the starter</h3>
            <p className={styles.stepText}>
              <code>giget</code> copies the selected starter folder into <code>my-app</code> without
              cloning the monorepo or its history.
            </p>
            <PackageManagerTabs
              command={`giget@latest gh:Blinks44/moduix/starters/${activeViteSlug} my-app`}
              dlx
            />
          </div>
        </li>

        <li className={styles.step}>
          <span className={styles.stepNumber}>2</span>
          <div className={styles.stepBody}>
            <h3 className={styles.stepTitle}>Install and run</h3>
            <p className={styles.stepText}>
              Starters use published npm packages, so any package manager works.
            </p>
            <StarterInstall />
          </div>
        </li>

        <li className={styles.step}>
          <span className={styles.stepNumber}>3</span>
          <div className={styles.stepBody}>
            <h3 className={styles.stepTitle}>Make it yours</h3>
            <p className={styles.stepText}>
              Replace the sample rows in <code>src/data.ts</code> with your API, then remove the
              pages you do not need.
            </p>
          </div>
        </li>
      </ol>

      <section className={styles.sectionBlock}>
        <h3 className={styles.sectionTitle}>What’s inside</h3>
        <p className={styles.sectionLead}>
          One small app per framework and styling track. Every file is plain source you can edit or
          delete.
        </p>
        <StarterContents />
      </section>
    </div>
  );
}

function LaravelStarterFlow() {
  const [laravelBackend, setLaravelBackend] = useState<LaravelBackend>('php');
  const [laravelPhpFramework, setLaravelPhpFramework] = useState<LaravelPhpFramework>('react');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramBackend = params.get('backend');
    const paramFramework = params.get('framework');

    if (paramBackend === 'php' || paramBackend === 'rust' || paramBackend === 'go') {
      setLaravelBackend(paramBackend);
    }

    if (paramFramework === 'react' || paramFramework === 'vue' || paramFramework === 'svelte') {
      setLaravelPhpFramework(paramFramework);
    }
  }, []);

  if (import.meta.env.SSG_MD) {
    return (
      <>
        {laravelKits.map((kit) =>
          [
            `\n## ${kit.title}`,
            '',
            '```bash',
            kit.scaffold,
            ...(kit.overlayRepo
              ? [
                  'rm -rf resources/js/components/ui',
                  `pnpm dlx shadcn@latest init ${kit.registryUrl} --force --yes --no-reinstall`,
                  `pnpm dlx giget@latest ${kit.overlayRepo} . --force`,
                ]
              : [`pnpm dlx shadcn@latest init ${kit.registryUrl}`]),
            `pnpm dlx shadcn@latest add ${kit.namespace}/tabs`,
            '```\n',
          ].join('\n'),
        )}
      </>
    );
  }

  const activeLaravel =
    laravelKits.find(
      (item) =>
        item.backend === laravelBackend &&
        (laravelBackend !== 'php' || item.framework === laravelPhpFramework),
    ) ?? laravelKits[0];
  const isPhpKit = Boolean(activeLaravel.overlayRepo);

  const handleLaravelBackendChange = (next: LaravelBackend) => {
    setLaravelBackend(next);
    updateQueryParams(
      next === 'php' ? { backend: next, framework: laravelPhpFramework } : { backend: next },
    );
  };

  const handleLaravelPhpFrameworkChange = (next: LaravelPhpFramework) => {
    setLaravelPhpFramework(next);
    updateQueryParams({ backend: 'php', framework: next });
  };

  return (
    <div className={`rp-not-doc ${styles.flow}`}>
      <div className={styles.selector} aria-label="Laravel kit selector">
        <div className={`${styles.group} ${styles.groupFull}`}>
          <p className={styles.groupLabel}>Backend</p>
          <SegmentGroup
            size="lg"
            value={laravelBackend}
            onValueChange={(details) => {
              if (details.value === 'php' || details.value === 'rust' || details.value === 'go') {
                handleLaravelBackendChange(details.value);
              }
            }}
            className={styles.segmentGroup}
            aria-label="Laravel backend"
          >
            <SegmentGroupIndicator />
            {laravelBackends.map(({ backend, label, Icon }) => (
              <SegmentGroupItem key={backend} value={backend} className={styles.segmentItem}>
                <SegmentGroupItemText className={styles.segmentLabel}>
                  <Icon className={styles.brandIcon} />
                  {label}
                </SegmentGroupItemText>
                <SegmentGroupItemHiddenInput />
              </SegmentGroupItem>
            ))}
          </SegmentGroup>
        </div>

        {laravelBackend === 'php' && (
          <div className={`${styles.group} ${styles.groupFull}`}>
            <p className={styles.groupLabel}>Framework</p>
            <SegmentGroup
              size="lg"
              value={laravelPhpFramework}
              onValueChange={(details) => {
                if (
                  details.value === 'react' ||
                  details.value === 'vue' ||
                  details.value === 'svelte'
                ) {
                  handleLaravelPhpFrameworkChange(details.value);
                }
              }}
              className={styles.segmentGroup}
              aria-label="Laravel frontend framework"
            >
              <SegmentGroupIndicator />
              {laravelPhpFrameworks.map(({ framework: fw, label, Icon }) => (
                <SegmentGroupItem key={fw} value={fw} className={styles.segmentItem}>
                  <SegmentGroupItemText className={styles.segmentLabel}>
                    <Icon className={styles.brandIcon} />
                    {label}
                  </SegmentGroupItemText>
                  <SegmentGroupItemHiddenInput />
                </SegmentGroupItem>
              ))}
            </SegmentGroup>
          </div>
        )}
      </div>

      <article className={styles.kitBanner}>
        <span className={styles.kitIconTile}>
          <LaravelIcon className={styles.kitTileSvg} />
        </span>
        <div className={styles.kitBannerText}>
          <div className={styles.heroTitleRow}>
            <strong className={styles.heroTitle}>{activeLaravel.title}</strong>
            <activeLaravel.BackendIcon className={styles.inlineBrandIcon} />
            <activeLaravel.FrameworkIcon className={styles.inlineBrandIcon} />
          </div>
          <p className={styles.heroMeta}>{activeLaravel.meta}</p>
          <p className={styles.heroDescription}>{activeLaravel.summary}</p>
        </div>
        <div className={styles.kitBannerActions}>
          <a
            className={styles.button}
            href={activeLaravel.registryUrl}
            target="_blank"
            rel="noreferrer"
          >
            Registry JSON
            <ArrowUpRight aria-hidden="true" />
          </a>
          <a
            className={styles.button}
            href={activeLaravel.sourceUrl}
            aria-label={`${activeLaravel.title} · GitHub`}
            target="_blank"
            rel="noreferrer"
          >
            <span className={styles.github} aria-hidden="true" />
          </a>
        </div>
      </article>

      <ol className={styles.steps}>
        <li className={styles.step}>
          <span className={styles.stepNumber}>1</span>
          <div className={styles.stepBody}>
            <h3 className={styles.stepTitle}>Scaffold the Laravel app</h3>
            <p className={styles.stepText}>
              Install the{' '}
              <a href="https://laravel.com/docs" target="_blank" rel="noreferrer">
                Laravel CLI
              </a>{' '}
              and create a new{' '}
              {isPhpKit ? activeLaravel.frameworkLabel : activeLaravel.backendLabel} project.
            </p>
            <CodeBlockRuntime lang="bash" code={activeLaravel.scaffold} />
          </div>
        </li>

        {isPhpKit ? (
          <>
            <li className={styles.step}>
              <span className={styles.stepNumber}>2</span>
              <div className={styles.stepBody}>
                <h3 className={styles.stepTitle}>Replace starter UI with moduix</h3>
                <p className={styles.stepText}>
                  Remove the default UI folder, then run <code>shadcn init</code> to write{' '}
                  <code>components.json</code>, update <code>resources/css/app.css</code>, and
                  install {activeLaravel.componentCount} starter components.
                </p>
                <PackageManagerTabs
                  command={{
                    npm: `rm -rf resources/js/components/ui\nnpx shadcn@latest init ${activeLaravel.registryUrl} --force --yes --no-reinstall`,
                    yarn: `rm -rf resources/js/components/ui\nyarn dlx shadcn@latest init ${activeLaravel.registryUrl} --force --yes --no-reinstall`,
                    pnpm: `rm -rf resources/js/components/ui\npnpm dlx shadcn@latest init ${activeLaravel.registryUrl} --force --yes --no-reinstall`,
                    bun: `rm -rf resources/js/components/ui\nbunx shadcn@latest init ${activeLaravel.registryUrl} --force --yes --no-reinstall`,
                    deno: `rm -rf resources/js/components/ui\ndeno run -A npm:shadcn@latest init ${activeLaravel.registryUrl} --force --yes --no-reinstall`,
                  }}
                />
              </div>
            </li>

            <li className={styles.step}>
              <span className={styles.stepNumber}>3</span>
              <div className={styles.stepBody}>
                <h3 className={styles.stepTitle}>Apply the adapted starter pages</h3>
                <p className={styles.stepText}>
                  Copy the adapted starter components, layouts, and auth/settings pages wired to the
                  moduix flat component API.
                </p>
                <PackageManagerTabs
                  command={`giget@latest ${activeLaravel.overlayRepo} . --force`}
                  dlx
                />
              </div>
            </li>

            <li className={styles.step}>
              <span className={styles.stepNumber}>4</span>
              <div className={styles.stepBody}>
                <h3 className={styles.stepTitle}>Add more components or blocks</h3>
                <p className={styles.stepText}>
                  <code>components.json</code> is wired to <code>{activeLaravel.namespace}</code>{' '}
                  and <code>@moduix-blocks</code>, so you can add any component or block by name.
                </p>
                <PackageManagerTabs
                  command={`shadcn@latest add ${activeLaravel.namespace}/tabs`}
                  dlx
                />
              </div>
            </li>
          </>
        ) : (
          <>
            <li className={styles.step}>
              <span className={styles.stepNumber}>2</span>
              <div className={styles.stepBody}>
                <h3 className={styles.stepTitle}>Apply the moduix kit</h3>
                <p className={styles.stepText}>
                  Run <code>shadcn init</code> with the kit URL to write{' '}
                  <code>components.json</code>, update <code>resources/css/app.css</code>, and
                  install {activeLaravel.componentCount} starter components.
                </p>
                <PackageManagerTabs
                  command={`shadcn@latest init ${activeLaravel.registryUrl}`}
                  dlx
                />
              </div>
            </li>

            <li className={styles.step}>
              <span className={styles.stepNumber}>3</span>
              <div className={styles.stepBody}>
                <h3 className={styles.stepTitle}>Add more components or blocks</h3>
                <p className={styles.stepText}>
                  <code>components.json</code> is wired to <code>{activeLaravel.namespace}</code>{' '}
                  and <code>@moduix-blocks</code>, so you can add any component or block by name.
                </p>
                <PackageManagerTabs
                  command={`shadcn@latest add ${activeLaravel.namespace}/tabs`}
                  dlx
                />
              </div>
            </li>
          </>
        )}
      </ol>

      <section className={styles.kitSummaryCard}>
        <h3 className={styles.sectionTitle}>What’s configured</h3>
        <ul className={styles.features}>
          <li>
            <Check aria-hidden="true" />
            <span>
              <code>components.json</code> wired to <code>{activeLaravel.namespace}</code> and{' '}
              <code>@moduix-blocks</code>
            </span>
          </li>
          <li>
            <Check aria-hidden="true" />
            <span>
              <code>resources/css/app.css</code> loading moduix Tailwind CSS v4 tokens before{' '}
              <code>@import &apos;tailwindcss&apos;</code> and isolating <code>#app</code> for
              overlays
            </span>
          </li>
          <li>
            <Check aria-hidden="true" />
            <span>
              {activeLaravel.componentCount} starter components in{' '}
              <code>resources/js/components/ui/</code> and shared helpers in{' '}
              <code>resources/js/lib/moduix/</code>
            </span>
          </li>
          {isPhpKit && (
            <li>
              <Check aria-hidden="true" />
              <span>
                Adapted starter components, layouts, and auth/settings pages in{' '}
                <code>resources/js/</code> using moduix’s flat component API
              </span>
            </li>
          )}
        </ul>
        <p className={styles.kitComponentList}>
          <strong>Starter components:</strong> {activeLaravel.componentsList}.
        </p>
      </section>
    </div>
  );
}

function AdonisStarterFlow() {
  const [adonisFramework, setAdonisFramework] = useState<AdonisFramework>('react');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramFramework = params.get('framework');

    if (paramFramework === 'react' || paramFramework === 'vue') {
      setAdonisFramework(paramFramework);
    }
  }, []);

  if (import.meta.env.SSG_MD) {
    return (
      <>
        {adonisKits.map((kit) =>
          [
            `\n## ${kit.title}`,
            '',
            '```bash',
            `pnpm dlx create-adonisjs@latest my-app -K=${kit.kitFlag}`,
            'cd my-app',
            `pnpm dlx giget@latest ${kit.overlayRepo} . --force`,
            `pnpm dlx shadcn@latest add ${kit.registryUrl} --overwrite --yes`,
            `pnpm dlx shadcn@latest add ${kit.namespace}/tabs`,
            '```\n',
          ].join('\n'),
        )}
      </>
    );
  }

  const activeAdonis =
    adonisKits.find((item) => item.framework === adonisFramework) ?? adonisKits[0];

  const handleAdonisFrameworkChange = (next: AdonisFramework) => {
    setAdonisFramework(next);
    updateQueryParams({ framework: next });
  };

  return (
    <div className={`rp-not-doc ${styles.flow}`}>
      <div className={styles.selector} aria-label="AdonisJS kit selector">
        <div className={`${styles.group} ${styles.groupFull}`}>
          <p className={styles.groupLabel}>Framework</p>
          <SegmentGroup
            size="lg"
            value={adonisFramework}
            onValueChange={(details) => {
              if (details.value === 'react' || details.value === 'vue') {
                handleAdonisFrameworkChange(details.value);
              }
            }}
            className={styles.segmentGroup}
            aria-label="AdonisJS framework"
          >
            <SegmentGroupIndicator />
            {adonisKits.map(({ framework: fw, label, Icon }) => (
              <SegmentGroupItem key={fw} value={fw} className={styles.segmentItem}>
                <SegmentGroupItemText className={styles.segmentLabel}>
                  <Icon className={styles.brandIcon} />
                  {label}
                </SegmentGroupItemText>
                <SegmentGroupItemHiddenInput />
              </SegmentGroupItem>
            ))}
          </SegmentGroup>
        </div>
      </div>

      <article className={styles.kitBanner}>
        <span className={styles.kitIconTile}>
          <AdonisIcon className={styles.kitTileSvg} />
        </span>
        <div className={styles.kitBannerText}>
          <div className={styles.heroTitleRow}>
            <strong className={styles.heroTitle}>{activeAdonis.title}</strong>
            <activeAdonis.Icon className={styles.inlineBrandIcon} />
          </div>
          <p className={styles.heroMeta}>{activeAdonis.meta}</p>
          <p className={styles.heroDescription}>{activeAdonis.summary}</p>
        </div>
        <div className={styles.kitBannerActions}>
          <a
            className={styles.button}
            href={activeAdonis.registryUrl}
            target="_blank"
            rel="noreferrer"
          >
            Registry JSON
            <ArrowUpRight aria-hidden="true" />
          </a>
          <a
            className={styles.button}
            href={activeAdonis.sourceUrl}
            aria-label={`${activeAdonis.title} · GitHub`}
            target="_blank"
            rel="noreferrer"
          >
            <span className={styles.github} aria-hidden="true" />
          </a>
        </div>
      </article>

      <ol className={styles.steps}>
        <li className={styles.step}>
          <span className={styles.stepNumber}>1</span>
          <div className={styles.stepBody}>
            <h3 className={styles.stepTitle}>Scaffold the AdonisJS app</h3>
            <p className={styles.stepText}>
              Create a new AdonisJS v7 Inertia project using the official {activeAdonis.label}{' '}
              starter kit.
            </p>
            <PackageManagerTabs
              command={{
                npm: `npx create-adonisjs@latest my-app -K=${activeAdonis.kitFlag}\ncd my-app`,
                yarn: `yarn dlx create-adonisjs@latest my-app -K=${activeAdonis.kitFlag}\ncd my-app`,
                pnpm: `pnpm dlx create-adonisjs@latest my-app -K=${activeAdonis.kitFlag}\ncd my-app`,
                bun: `bunx create-adonisjs@latest my-app -K=${activeAdonis.kitFlag}\ncd my-app`,
                deno: `deno run -A npm:create-adonisjs@latest my-app -K=${activeAdonis.kitFlag}\ncd my-app`,
              }}
            />
          </div>
        </li>

        <li className={styles.step}>
          <span className={styles.stepNumber}>2</span>
          <div className={styles.stepBody}>
            <h3 className={styles.stepTitle}>Apply the config overlay</h3>
            <p className={styles.stepText}>
              Official AdonisJS v7 Inertia starters ship with plain CSS and no Tailwind, so setup
              copies <code>components.json</code>, <code>@/*</code> path aliases,{' '}
              <code>inertia/css/moduix.css</code>, and the Inertia entry import first.
            </p>
            <PackageManagerTabs
              command={`giget@latest ${activeAdonis.overlayRepo} . --force`}
              dlx
            />
          </div>
        </li>

        <li className={styles.step}>
          <span className={styles.stepNumber}>3</span>
          <div className={styles.stepBody}>
            <h3 className={styles.stepTitle}>Install the starter components</h3>
            <p className={styles.stepText}>
              Run <code>shadcn add</code> with the kit URL to install the moduix CSS Modules
              foundation and 23 starter components into <code>inertia/components/ui/</code> and{' '}
              <code>inertia/lib/moduix/</code>.
            </p>
            <PackageManagerTabs
              command={`shadcn@latest add ${activeAdonis.registryUrl} --overwrite --yes`}
              dlx
            />
          </div>
        </li>

        <li className={styles.step}>
          <span className={styles.stepNumber}>4</span>
          <div className={styles.stepBody}>
            <h3 className={styles.stepTitle}>Add more components</h3>
            <p className={styles.stepText}>
              <code>components.json</code> is wired to <code>{activeAdonis.namespace}</code>, so you
              can add any remaining component by name.
            </p>
            <PackageManagerTabs command={`shadcn@latest add ${activeAdonis.namespace}/tabs`} dlx />
          </div>
        </li>
      </ol>

      <section className={styles.kitSummaryCard}>
        <h3 className={styles.sectionTitle}>What’s configured</h3>
        <ul className={styles.features}>
          <li>
            <Check aria-hidden="true" />
            <span>
              <code>components.json</code> configured for CSS Modules (
              <code>{activeAdonis.namespace}</code>) with <code>@/*</code> mapped to{' '}
              <code>./inertia/*</code>
            </span>
          </li>
          <li>
            <Check aria-hidden="true" />
            <span>
              <code>inertia/css/moduix.css</code> loading moduix tokens, wrapping AdonisJS’s{' '}
              <code>app.css</code> into <code>@layer base</code>, syncing <code>color-scheme</code>{' '}
              with <code>data-theme</code>, and isolating <code>#app</code>
            </span>
          </li>
          <li>
            <Check aria-hidden="true" />
            <span>
              23 starter components in <code>inertia/components/ui/</code> and shared styles and
              helpers in <code>inertia/lib/moduix/</code>
            </span>
          </li>
        </ul>
        <p className={styles.kitComponentList}>
          <strong>Starter components:</strong> {starterKitComponents}.
        </p>
      </section>
    </div>
  );
}

export {
  AdonisStarterFlow,
  LaravelStarterFlow,
  StarterCards,
  StarterContents,
  StarterEntry,
  StarterInstall,
  StarterPlatforms,
  ViteStarterFlow,
};