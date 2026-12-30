import { pluginVue } from '@rsbuild/plugin-vue';
import { defineConfig } from '@rslib/core';
import { fileURLToPath } from 'node:url';
import dts from 'unplugin-dts/rspack';

export default defineConfig({
  source: {
    entry: {
      index: ['./src/**/*.{css,ts,vue}'],
    },
    tsconfigPath: './tsconfig.build.json',
  },
  lib: [
    {
      id: 'compiled',
      bundle: false,
      format: 'esm',
      plugins: [pluginVue()],
      syntax: 'es2023',
    },
  ],
  output: {
    copy: [
      {
        from: '../foundation/src/styles',
        globOptions: {
          ignore: ['**/variables-ark.css', '**/tailwind*.css'],
        },
        to: 'styles',
      },
      {
        from: '../foundation/src/presets',
        to: 'presets',
      },
    ],
    target: 'web',
  },
  tools: {
    lightningcssLoader: {
      // Language-based lowering cannot preserve nested direction overrides.
      exclude: { dirSelector: true },
    },

    rspack: {
      plugins: [
        dts({
          root: fileURLToPath(new URL('.', import.meta.url)),
          entryRoot: 'src',
          outDirs: 'dist',
          tsconfigPath: './tsconfig.build.json',
          cleanVueFileName: false,
          pathsToAliases: true,
          afterDiagnostic(diagnostics) {
            if (diagnostics.length) {
              throw new Error(
                'Vue declaration generation failed. See the TypeScript diagnostics above.',
              );
            }
          },
        }),
      ],
    },
  },
});