# `@mdx-js/node-loader`

[![Build][badge-build-image]][badge-build-url]
[![Coverage][badge-coverage-image]][badge-coverage-url]
[![Downloads][badge-downloads-image]][badge-downloads-url]

Node.js hooks (also known as loaders) for MDX.

<!-- more -->

## Contents

* [What is this?](#what-is-this)
* [When should I use this?](#when-should-i-use-this)
* [Install](#install)
* [Use](#use)
* [API](#api)
  * [`Options`](#options)
  * [`createLoader(options?)`](#createloaderoptions)
  * [`createLoaderSync(options?)`](#createloadersyncoptions)
  * [`initialize`](#initialize)
  * [`load`](#load)
* [Compatibility](#compatibility)
* [Security](#security)
* [Contribute](#contribute)
* [License](#license)

## What is this?

This package contains Node.js hooks to add support for importing MDX files.
It supports asynchronous customization hooks (see
[`module.register`][nodejs-register]) and synchronous customization hooks
(see [`module.registerHooks`][nodejs-register-hooks]).
Node.js 26 deprecates `module.register` but still supports it.

## When should I use this?

This integration is useful if you’re using Node and want to import MDX files
from the file system.

If you’re using a bundler (webpack, Rollup, esbuild), or a site builder
(Next.js) or build system (Vite) which comes with a bundler, you can instead
use another integration: see [§
Integrations][mdxjs-docs-getting-started-integrations].

## Install

This package is [ESM only][github-gist-esm].
In Node.js (version 16+),
install with [npm][npmjs-install]:

```sh
npm install @mdx-js/node-loader
```

## Use

Say we have an MDX document, `example.mdx`:

```mdx
export function Thing() {
  return <>World!</>
}

# Hello, <Thing />
```

…and our module `example.js` looks as follows:

```tsx
import {renderToStaticMarkup} from 'react-dom/server'
import React from 'react'
import Content from './example.mdx'

console.log(renderToStaticMarkup(React.createElement(Content)))
```

…and a module `register.js` to register our hooks:

```tsx
import {register} from 'node:module'

register('@mdx-js/node-loader', import.meta.url)
```

…then running with:

```sh
node --import ./register.js example.js
```

…yields:

```html
<h1>Hello, World!</h1>
```

To pass options,
use the `data` field:

```tsx
import {register} from 'node:module'

register('@mdx-js/node-loader', import.meta.url, {
  data: {/* jsxImportSource: …, otherOptions… */}
})
```

For synchronous plugins on Node.js 22.15.0 or 23.5.0 and later,
use synchronous customization hooks instead:

```tsx
import {registerHooks} from 'node:module'
import {createLoaderSync} from '@mdx-js/node-loader'

registerHooks(createLoaderSync({/* jsxImportSource: …, otherOptions… */}))
```

Run the same `node --import ./register.js example.js` command.
Use asynchronous customization hooks if plugins need to perform asynchronous
work or if your Node.js version does not support `registerHooks`.

> 👉 **Note**: in Node.js 26 and higher,
> you get the following warning,
> which you can ignore:
>
> ```text
> (node:95170) [DEP0205] DeprecationWarning: `module.register()` is deprecated. Use `module.registerHooks()` instead.
> ```

> 👉 **Note**: `register` was added in Node.js 18.19 and 20.6.
> In older versions,
> use `node --loader=@mdx-js/node-loader example.js` instead.

## API

This package exports the identifiers
[`createLoader`][api-create-loader],
[`createLoaderSync`][api-create-loader-sync],
[`initialize`][api-initialize], and
[`load`][api-load].
There is no default export.
It exports the additional [TypeScript][] type
[`Options`][api-options].

See [§ Types][mdxjs-docs-getting-started-types] on our website for information
on types.

### `Options`

Configuration (TypeScript type).

Options are the same as [`CompileOptions` from
`@mdx-js/mdx`][mdxjs-packages-mdx-compile-options] with the exception that the
`development` option is supported based on whether you run Node with
`--conditions development`.
You cannot pass it manually.

### `createLoader(options?)`

Create Node.js hooks to handle markdown and MDX.

###### Parameters

* `options` ([`Options`][api-options], optional)
  — configuration

###### Returns

Node.js hooks
([`initialize`][api-initialize] and [`load`][api-load]).

### `createLoaderSync(options?)`

Create synchronous Node.js hooks for
[`module.registerHooks`][nodejs-register-hooks].
Pass options directly instead of using an `initialize` hook.
Plugins must not perform asynchronous work.

###### Parameters

* `options` ([`Options`][api-options], optional)
  — configuration

###### Returns

Synchronous Node.js hooks (`{load}`).

### `initialize`

Pass options to the loader.

Node.js calls this with the `data` given to
[`module.register`][nodejs-register],
which must be [`Options`][api-options] (optional).

### `load`

Load `file:` URLs to MD(X) files.

See [`load` in the Node.js docs][nodejs-load] for more info.

## Compatibility

Projects maintained by the unified collective are compatible with maintained
versions of Node.js.

When we cut a new major release,
we drop support for unmaintained versions of Node.
This means we try to keep the current release line,
`@mdx-js/node-loader@3`,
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

[api-create-loader]: #createloaderoptions

[api-create-loader-sync]: #createloadersyncoptions

[api-initialize]: #initialize

[api-load]: #load

[api-options]: #options

[badge-build-image]: https://github.com/mdx-js/mdx/workflows/main/badge.svg

[badge-build-url]: https://github.com/mdx-js/mdx/actions

[badge-coverage-image]: https://img.shields.io/codecov/c/github/mdx-js/mdx.svg

[badge-coverage-url]: https://codecov.io/github/mdx-js/mdx

[badge-downloads-image]: https://img.shields.io/npm/dm/@mdx-js/node-loader.svg

[badge-downloads-url]: https://www.npmjs.com/package/@mdx-js/node-loader

[file-license]: https://github.com/mdx-js/mdx/blob/main/packages/node-loader/license

[github-gist-esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[health-coc]: https://github.com/mdx-js/.github/blob/main/code-of-conduct.md

[mdxjs-community-contribute]: https://mdxjs.com/community/contribute/

[mdxjs-community-support]: https://mdxjs.com/community/support/

[mdxjs-docs-getting-started-integrations]: https://mdxjs.com/docs/getting-started/#integrations

[mdxjs-docs-getting-started-security]: https://mdxjs.com/docs/getting-started/#security

[mdxjs-docs-getting-started-types]: https://mdxjs.com/docs/getting-started/#types

[mdxjs-packages-mdx-compile-options]: https://mdxjs.com/packages/mdx/#compileoptions

[nodejs-load]: https://nodejs.org/api/module.html#loadurl-context-nextload

[nodejs-register]: https://nodejs.org/api/module.html#moduleregisterspecifier-parenturl-options

[nodejs-register-hooks]: https://nodejs.org/api/module.html#moduleregisterhooksoptions

[npmjs-install]: https://docs.npmjs.com/cli/install

[typescript]: https://www.typescriptlang.org

[wooorm]: https://wooorm.com
