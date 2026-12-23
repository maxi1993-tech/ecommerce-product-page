'use strict';
const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  { ignores: ['test-results/**', 'playwright-report/**', '.lighthouseci/**'] },
  js.configs.recommended,
  { files: ['src/**/*.js'], languageOptions: { sourceType: 'module', globals: globals.browser } },
  {
    files: ['tests/**/*.js', '*.config.js', '*.cjs'],
    languageOptions: { sourceType: 'commonjs', globals: { ...globals.node, ...globals.browser } },
  },
  { linterOptions: { reportUnusedDisableDirectives: 'error' } },
];
