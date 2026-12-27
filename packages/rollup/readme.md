# `@mdx-js/rollup`

[![Build][badge-build-image]][badge-build-url]
[![Coverage][badge-coverage-image]][badge-coverage-url]
[![Downloads][badge-downloads-image]][badge-downloads-url]

Rollup (and Vite) plugin for MDX.

<!-- more -->

## Contents

* [What is this?](#what-is-this)
* [When should I use this?](#when-should-i-use-this)
* [Install](#install)
* [Use](#use)
* [API](#api)
  * [`Options`](#options)
  * [`mdx(options?)`](#mdxoptions)
* [Examples](#examples)
  * [Combine with Babel](#combine-with-babel)
* [Compatibility](#compatibility)
* [Security](#security)
* [Contribute](#contribute)
* [License](#license)

## What is this?

This package is a Rollup (and Vite) plugin to support MDX.

## When should I use this?

This integration is useful if you’re using Rollup (or another tool that uses
Rollup, such as Vite).

This integration can be combined with the Babel plugin to compile modern
JavaScript features to ones your users support.

If you want to evaluate MDX code then the lower-level compiler (`@mdx-js/mdx`)
can be used manually.

## Install

This package is [ESM only][github-gist-esm].
In Node.js (version 16+),
install with [npm][npmjs-install]:

```sh
npm install @mdx-js/rollup
```

## Use

Add something along these lines to your `rollup.config.js`:

```tsx
/**
 * @import {RollupOptions} from 'rollup'
 */

import mdx from '@mdx-js/rollup'

/** @type {RollupOptions} */
const config = {
  // …
  plugins: [
    // …
    mdx({/* jsxImportSource: …, otherOptions… */})
  ]
}

export default config
```

See also [¶ Vite][mdxjs-docs-getting-started-vite] if you’re using Rollup
through it for more info.

## API

This package exports no identifiers.
The default export is [`mdx`][api-mdx].
It exports the additional [TypeScript][] type
[`Options`][api-options].

See [§ Types][mdxjs-docs-getting-started-types] on our website for information
on types.

### `Options`

Configuration (TypeScript type).

Options are the same as [`CompileOptions` from
`@mdx-js/mdx`][mdxjs-packages-mdx-compile-options] with the exception that the
`SourceMapGenerator` option is supported based on how you configure Rollup.
You cannot pass it manually.
When using Vite, the `development` option is also supported based on how you
configure Vite.

There are also two additional options:

###### Fields

* `exclude` (`Array<RegExp | string>`, `RegExp`, or `string`, optional)
  — [picomatch][github-picomatch] patterns to exclude
* `include` (`Array<RegExp | string>`, `RegExp`, or `string`, optional)
  — [picomatch][github-picomatch] patterns to include

### `mdx(options?)`

Create a [Rollup][] (and Vite) plugin to compile MDX to JS.

###### Parameters

* `options` ([`Options`][api-options], optional)
  — configuration

###### Returns

Plugin that is compatible with both Rollup and Vite (`Plugin`).

## Examples

### Combine with Babel

If you use modern JavaScript features you might want to use Babel through
[`@rollup/plugin-babel`][github-rollup-plugin-babel] to compile to code that
works:

```tsx
/**
 * @import {RollupOptions} from 'rollup'
 */

import mdx from '@mdx-js/rollup'
import {babel} from '@rollup/plugin-babel'

/** @type {RollupOptions} */
const config = {
  // …
  plugins: [
    // …
    mdx({/* jsxImportSource: …, otherOptions… */}),
    babel({
      // Also run on what used to be `.mdx` (but is now JS):
      extensions: ['.js', '.jsx', '.cjs', '.mjs', '.md', '.mdx']
      // Other options…
    })
  ]
}

export default config
```

## Compatibility

Projects maintained by the unified collective are compatible with maintained
versions of Node.js.

When we cut a new major release,
we drop support for unmaintained versions of Node.
This means we try to keep the current release line,
`@mdx-js/rollup@3`,
compatible with Node.js 16.

## Security

See [§ Security][mdxjs-docs-getting-started-security] on our website for
information.

## Contribute

See [§ Contribute][mdxjs-community-contribute] on our website for ways to get
started.
See [§ Support][mdxjs-community-support] for ways to get help.

This project has a [code of conduct][health-coc].
By interacting with this repository,
organization,
or community you agree to abide by its terms.

## License

[MIT][file-license] © [Titus Wormer][wooorm]

<!-- Definitions -->

[api-mdx]: #mdxoptions

[api-options]: #options

[badge-build-image]: https://github.com/mdx-js/mdx/workflows/main/badge.svg

[badge-build-url]: https://github.com/mdx-js/mdx/actions

[badge-coverage-image]: https://img.shields.io/codecov/c/github/mdx-js/mdx.svg

[badge-coverage-url]: https://codecov.io/github/mdx-js/mdx

[badge-downloads-image]: https://img.shields.io/npm/dm/@mdx-js/rollup.svg

[badge-downloads-url]: https://www.npmjs.com/package/@mdx-js/rollup

[file-license]: https://github.com/mdx-js/mdx/blob/main/packages/rollup/license

[github-gist-esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[github-picomatch]: https://github.com/micromatch/picomatch#globbing-features

[github-rollup-plugin-babel]: https://github.com/rollup/plugins/tree/HEAD/packages/babel

[health-coc]: https://github.com/mdx-js/.github/blob/main/code-of-conduct.md

[mdxjs-community-contribute]: https://mdxjs.com/community/contribute/

[mdxjs-community-support]: https://mdxjs.com/community/support/

[mdxjs-docs-getting-started-security]: https://mdxjs.com/docs/getting-started/#security

[mdxjs-docs-getting-started-types]: https://mdxjs.com/docs/getting-started/#types

[mdxjs-docs-getting-started-vite]: https://mdxjs.com/docs/getting-started/#vite

[mdxjs-packages-mdx-compile-options]: https://mdxjs.com/packages/mdx/#compileoptions

[npmjs-install]: https://docs.npmjs.com/cli/install

[rollup]: https://rollupjs.org

[typescript]: https://www.typescriptlang.org

[wooorm]: https://wooorm.com
