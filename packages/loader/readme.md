# `@mdx-js/loader`

[![Build][badge-build-image]][badge-build-url]
[![Coverage][badge-coverage-image]][badge-coverage-url]
[![Downloads][badge-downloads-image]][badge-downloads-url]

webpack loader for MDX.

<!-- more -->

## Contents

* [What is this?](#what-is-this)
* [When should I use this?](#when-should-i-use-this)
* [Install](#install)
* [Use](#use)
* [API](#api)
  * [`Options`](#options)
  * [`mdx`](#mdx)
* [Examples](#examples)
  * [Combine with Babel](#combine-with-babel)
* [Compatibility](#compatibility)
* [Security](#security)
* [Contribute](#contribute)
* [License](#license)

## What is this?

This package is a webpack loader to support MDX.

## When should I use this?

This integration is useful if you’re using webpack (or another tool that uses
webpack, such as Next.js or Rspack).

This integration can be combined with the Babel loader to compile modern
JavaScript features to ones your users support.

If you want to evaluate MDX code then the lower-level compiler (`@mdx-js/mdx`)
can be used manually.

## Install

This package is [ESM only][github-gist-esm].
In Node.js (version 16+),
install with [npm][npmjs-install]:

```sh
npm install @mdx-js/loader
```

## Use

Add something along these lines to your `webpack.config.js`:

```tsx
/**
 * @import {Options} from '@mdx-js/loader'
 * @import {Configuration} from 'webpack'
 */

/** @type {Configuration} */
const webpackConfig = {
  module: {
    // …
    rules: [
      // …
      {
        test: /\.mdx?$/,
        use: [
          {
            loader: '@mdx-js/loader',
            /** @type {Options} */
            options: {/* jsxImportSource: …, otherOptions… */}
          }
        ]
      }
    ]
  }
}

export default webpackConfig
```

See also [¶ Next.js][mdxjs-docs-getting-started-nextjs] if you’re using webpack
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
`SourceMapGenerator` and `development` options are supported based on how you
configure webpack.
You cannot pass them manually.

### `mdx`

Compile MDX to JS with [webpack][] (5+).

Configuration (see [`Options`][api-options]) is passed separately through
webpack.

## Examples

### Combine with Babel

If you use modern JavaScript features you might want to use Babel through
[`babel-loader`][webpack-babel-loader] to compile to code that works in older
browsers:

```tsx
/**
 * @import {Options} from '@mdx-js/loader'
 * @import {Configuration} from 'webpack'
 */

/** @type {Configuration} */
const webpackConfig = {
  module: {
    // …
    rules: [
      // …
      {
        test: /\.mdx?$/,
        use: [
          // Note that Webpack runs right-to-left: `@mdx-js/loader` is used first, then
          // `babel-loader`.
          {loader: 'babel-loader', options: {}},
          {
            loader: '@mdx-js/loader',
            /** @type {Options} */
            options: {}
          }
        ]
      }
    ]
  }
}

export default webpackConfig
```

## Compatibility

Projects maintained by the unified collective are compatible with maintained
versions of Node.js.

When we cut a new major release,
we drop support for unmaintained versions of Node.
This means we try to keep the current release line,
`@mdx-js/loader@3`,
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

[MIT][file-license] © Compositor and [Vercel][]

<!-- Definitions -->

[api-mdx]: #mdx

[api-options]: #options

[badge-build-image]: https://github.com/mdx-js/mdx/workflows/main/badge.svg

[badge-build-url]: https://github.com/mdx-js/mdx/actions

[badge-coverage-image]: https://img.shields.io/codecov/c/github/mdx-js/mdx.svg

[badge-coverage-url]: https://codecov.io/github/mdx-js/mdx

[badge-downloads-image]: https://img.shields.io/npm/dm/@mdx-js/loader.svg

[badge-downloads-url]: https://www.npmjs.com/package/@mdx-js/loader

[file-license]: https://github.com/mdx-js/mdx/blob/main/packages/loader/license

[github-gist-esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[health-coc]: https://github.com/mdx-js/.github/blob/main/code-of-conduct.md

[mdxjs-community-contribute]: https://mdxjs.com/community/contribute/

[mdxjs-community-support]: https://mdxjs.com/community/support/

[mdxjs-docs-getting-started-nextjs]: https://mdxjs.com/docs/getting-started/#nextjs

[mdxjs-docs-getting-started-security]: https://mdxjs.com/docs/getting-started/#security

[mdxjs-docs-getting-started-types]: https://mdxjs.com/docs/getting-started/#types

[mdxjs-packages-mdx-compile-options]: https://mdxjs.com/packages/mdx/#compileoptions

[npmjs-install]: https://docs.npmjs.com/cli/install

[typescript]: https://www.typescriptlang.org

[vercel]: https://vercel.com

[webpack]: https://webpack.js.org

[webpack-babel-loader]: https://webpack.js.org/loaders/babel-loader/
