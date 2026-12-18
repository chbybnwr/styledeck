/// <reference types="vitest/config" />

export { vitestConfig as default }

/** @type {import("vite").UserConfig} */
const vitestConfig = {
  plugins: [
    babel({
      presets: [
        {
          preset: () => ({
            plugins: [[decoratorsBabelPlugin, { version: '2023-11' }]],
          }),
          rolldown: {
            filter: {
              code: '@',
            },
          },
        },
      ],
    }),
  ],
  test: {
    name: 'unit',
    passWithNoTests: true,
    coverage: {
      exclude: ['src/test/**/*'],
    },
    include: [
      '**/*.spec.?(c|m)[jt]s?(x)',
      '**/*.error.spec-d.?(c|m)[jt]s?(x)',
      '**/*.manual.spec-d.?(c|m)[jt]s?(x)',
      //
    ],
    typecheck: {
      enabled: true,
      tsconfig: './tsconfig.test.json',
    },
  },
}

void 0

import babel from '@rolldown/plugin-babel'
import decoratorsBabelPlugin from '@babel/plugin-proposal-decorators'
//
