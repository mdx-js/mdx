/**
 * @import {FlatXoConfig} from 'xo'
 */

import xoReact from 'eslint-config-xo-react'

/** @type {FlatXoConfig} */
const xoConfig = [
  {
    name: 'default',
    prettier: 'compat',
    rules: {
      'arrow-body-style': 'off',
      complexity: 'off',
      curly: 'off',
      'import-x/no-extraneous-dependencies': 'off',
      'import-x/order': 'off',
      'jsdoc/check-indentation': 'off',
      'jsdoc/check-line-alignment': 'off',
      'jsdoc/imports-as-dependencies': 'off',
      'jsdoc/informative-docs': 'off',
      'jsdoc/no-bad-blocks': [
        'error',
        {ignore: ['jsxImportSource', 'jsxRuntime']}
      ],
      'jsdoc/reject-function-type': 'off',
      'jsdoc/require-asterisk-prefix': 'off',
      'jsdoc/require-description': 'off',
      'jsdoc/require-param-type': 'off',
      'jsdoc/require-returns-type': 'off',
      'jsdoc/valid-types': 'off',
      'max-depth': 'off',
      'max-lines': 'off',
      'n/no-extraneous-import': 'off',
      'no-shadow': 'off',
      'prefer-arrow-callback': 'off',
      'prefer-destructuring': 'off',
      'regexp/no-unused-capturing-group': 'off',
      'regexp/prefer-character-class': 'off',
      'regexp/prefer-named-capture-group': 'off',
      'regexp/sort-character-class-elements': 'off',
      'require-unicode-regexp': 'off',
      'unicorn/better-dom-traversing': 'off',
      'unicorn/consistent-boolean-name': 'off',
      'unicorn/logical-assignment-operators': 'off',
      'unicorn/max-nested-calls': 'off',
      'unicorn/name-replacements': 'off',
      'unicorn/no-computed-property-existence-check': 'off',
      'unicorn/no-declarations-before-early-exit': 'off',
      'unicorn/no-this-assignment': 'off',
      'unicorn/no-useless-coercion': 'off',
      'unicorn/operator-assignment': 'off',
      'unicorn/prefer-continue': 'off',
      'unicorn/prefer-default-parameters': 'off',
      'unicorn/prefer-early-return': 'off',
      'unicorn/prefer-else-if': 'off',
      'unicorn/prefer-includes-over-repeated-comparisons': 'off',
      'unicorn/prefer-simple-condition-first': 'off',
      'unicorn/prefer-smaller-scope': 'off',
      'unicorn/prefer-split-limit': 'off',
      'unicorn/prefer-spread': 'off',
      'unicorn/prefer-string-raw': 'off',
      'unicorn/prefer-ternary': 'off',
      'unicorn/prefer-then-catch': 'off',
      'unicorn/prefer-unicode-code-point-escapes': 'off',
      'unicorn/require-array-sort-compare': 'off',
      'unicorn/single-line-block-comment-style': 'off'
    },
    space: true
  },
  {
    name: 'new-apis',
    rules: {
      'n/prefer-process-get-builtin-module': 'off',
      'unicorn/no-array-reverse': 'off',
      'unicorn/no-array-sort': 'off',
      'unicorn/no-array-splice': 'off',
      'unicorn/prefer-array-from-async': 'off',
      'unicorn/prefer-at': 'off',
      'unicorn/prefer-get-or-insert-computed': 'off',
      'unicorn/prefer-group-by': 'off',
      'unicorn/prefer-iterator-helpers': 'off',
      'unicorn/prefer-iterator-to-array': 'off',
      'unicorn/prefer-iterator-to-array-at-end': 'off',
      'unicorn/prefer-iterator-zip': 'off',
      'unicorn/prefer-promise-try': 'off',
      'unicorn/prefer-promise-with-resolvers': 'off',
      'unicorn/prefer-set-methods': 'off',
      'unicorn/prefer-single-replace': 'off',
      'unicorn/prefer-string-replace-all': 'off',
      'unicorn/prefer-structured-clone': 'off',
      'unicorn/prefer-temporal-conversion': 'off'
    }
  },
  {ignores: ['**/*.{css,md,mdx}']},
  {
    files: ['**/*.ts'],
    rules: {
      '@typescript-eslint/array-type': ['error', {default: 'generic'}],
      '@typescript-eslint/consistent-type-definitions': ['error', 'interface'],
      '@typescript-eslint/no-restricted-types': 'off'
    }
  },
  ...xoReact({prettier: 'compat'}).map(function (d) {
    return {...d, files: ['**/*.jsx']}
  }),
  {
    files: ['**/*.jsx'],
    rules: {
      '@eslint-react/no-leaked-conditional-rendering': 'off',
      'no-unused-vars': [
        'error',
        {ignoreRestSiblings: true, varsIgnorePattern: '^React$'}
      ],
      'unicorn/name-replacements': 'off'
    }
  },
  {
    files: ['docs/_asset/*.{js,jsx}'],
    languageOptions: {
      globals: {
        CSS: 'readonly',
        HTMLButtonElement: 'readonly',
        document: 'readonly',
        window: 'readonly'
      }
    }
  },
  {
    files: ['packages/*/test/**/*.{js,jsx}'],
    rules: {
      'jsx-a11y-x/heading-has-content': 'off',
      'node-test/no-import-test-files': 'off',
      'node-test/prefer-assert-throws': 'off',
      'node-test/prefer-equality-assertion': 'off',
      'unicorn/prefer-math-constants': 'off'
    }
  },
  {
    files: ['**/package.json'],
    rules: {
      'package-json/no-nested-exports': 'off',
      'package-json/no-orphan-types': 'off',
      'package-json/peer-dependencies-as-dev-dependencies': 'off',
      'package-json/require-engines': 'off',
      'package-json/sort-files': 'off',
      'package-json/sort-properties': 'off'
    }
  }
]

export default xoConfig
