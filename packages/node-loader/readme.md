# `@mdx-js/node-loader`

[![Build][build-badge]][build]
[![Coverage][coverage-badge]][coverage]
[![Downloads][downloads-badge]][downloads]
[![Sponsors][sponsors-badge]][collective]
[![Backers][backers-badge]][collective]
[![Chat][chat-badge]][chat]

Node.js hooks (also knows as loaders) for MDX.

<!-- more -->

## Contents

* [What is this?](#what-is-this)
* [When should I use this?](#when-should-i-use-this)
* [Install](#install)
* [Use](#use)
* [API](#api)
  * [`createLoader(options?)`](#createloaderoptions)
  * [`createSyncLoader(options?)`](#createsyncloaderoptions)
  * [`initialize`](#initialize)
  * [`load`](#load)
  * [`Options`](#options)
* [Types](#types)
* [Compatibility](#compatibility)
* [Security](#security)
* [Contribute](#contribute)
* [License](#license)

## What is this?

This package contains Node.js hooks to add support for importing MDX files.
Node *Customization Hooks* are currently a release candidate.

## When should I use this?

This integration is useful if you’re using Node and want to import MDX files
from the file system.

If you’re using a bundler (webpack, Rollup, esbuild), or a site builder
(Next.js) or build system (Vite) which comes with a bundler, you can instead
another integration: see [§ Integrations][integrations].

## Install

This package is [ESM only][esm].
In Node.js (version 16+), install with [npm][]:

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

…then running with:

```sh
node --loader=@mdx-js/node-loader example.js
```

…yields:

```html
<h1>Hello, World!</h1>
```

> **Note**: if you use Node 18 and lower, then you can ignore the following
> warning:
>
> ```text
> (node:20718) ExperimentalWarning: Custom ESM Loaders is an experimental feature and might change at any > time
> (Use `node --trace-warnings ...` to show where the warning was created)
> ```

> **Note**: if you use Node 20 and higher, then you get the following warning:
>
> ```text
> (node:20908) ExperimentalWarning: `--experimental-loader` may be removed in the future; instead use > `register()`:
> --import 'data:text/javascript,import { register } from "node:module"; import { pathToFileURL } from > "node:url"; register("%40mdx-js/node-loader", pathToFileURL("./"));'
> ```
>
> You can solve that by adding a `register.js` file:
>
> ```tsx
> import {register} from 'node:module'
>
> register('@mdx-js/node-loader', import.meta.url)
> ```
>
> …and running `node --import ./register.js example.js` instead.

On Node.js 22.15.0, 23.5.0, and later, you can use synchronous hooks
instead.
Add a `register.js` file:

```tsx
import {registerHooks} from 'node:module'
import {createSyncLoader} from '@mdx-js/node-loader'

registerHooks(createSyncLoader())
```

…and run `node --import ./register.js example.js`.
Synchronous hooks only support synchronous plugins.

## API

This package exports the identifiers [`createLoader`][api-create-loader],
[`createSyncLoader`][api-create-sync-loader], [`initialize`][api-initialize],
and [`load`][api-load].
There is no default export.

### `createLoader(options?)`

Create asynchronous Node.js hooks to handle markdown and MDX.
These hooks can be registered with `module.register`.

###### Parameters

* `options` ([`Options`][api-options], optional)
  — configuration

###### Returns

Node.js hooks ([`{initialize, load}`][api-load]).

### `createSyncLoader(options?)`

Create synchronous Node.js hooks to handle markdown and MDX.
These hooks can be registered with `module.registerHooks`.
Only synchronous plugins are supported.

###### Parameters

* `options` ([`Options`][api-options], optional)
  — configuration

###### Returns

Synchronous Node.js hooks ([`{load}`][api-load]).

### `initialize`

Pass options to the default asynchronous loader.

### `load`

Load `file:` URLs to MD(X) files.

See [`load` in Node.js docs][node-load] for more info.

### `Options`

Configuration (TypeScript type).

Options are the same as [`CompileOptions` from `@mdx-js/mdx`][compile-options]
exception that the `development` option is supported based on whether you
run Node with `--conditions development`.
You cannot pass it manually.

## Types

This package is fully typed with [TypeScript][].
It exports the additional type [`Options`][api-options].
See [§ Types][types] on our website for information.

## Compatibility

Projects maintained by the unified collective are compatible with maintained
versions of Node.js.

When we cut a new major release, we drop support for unmaintained versions of
Node.
This means we try to keep the current release line, `@mdx-js/node-loader@^3`,
compatible with Node.js 16.

## Security

See [§ Security][security] on our website for information.

## Contribute

See [§ Contribute][contribute] on our website for ways to get started.
See [§ Support][support] for ways to get help.

This project has a [code of conduct][coc].
By interacting with this repository, organization, or community you agree to
abide by its terms.

## License

[MIT][] © [Titus Wormer][author]

[api-create-loader]: #createloaderoptions

[api-create-sync-loader]: #createsyncloaderoptions

[api-initialize]: #initialize

[api-load]: #load

[api-options]: #options

[author]: https://wooorm.com

[backers-badge]: https://opencollective.com/unified/backers/badge.svg

[build]: https://github.com/mdx-js/mdx/actions

[build-badge]: https://github.com/mdx-js/mdx/workflows/main/badge.svg

[chat]: https://github.com/mdx-js/mdx/discussions

[chat-badge]: https://img.shields.io/badge/chat-discussions-success.svg

[coc]: https://github.com/mdx-js/.github/blob/main/code-of-conduct.md

[collective]: https://opencollective.com/unified

[compile-options]: https://mdxjs.com/packages/mdx/#compileoptions

[contribute]: https://mdxjs.com/community/contribute/

[coverage]: https://codecov.io/github/mdx-js/mdx

[coverage-badge]: https://img.shields.io/codecov/c/github/mdx-js/mdx/main.svg

[downloads]: https://www.npmjs.com/package/@mdx-js/node-loader

[downloads-badge]: https://img.shields.io/npm/dm/@mdx-js/node-loader.svg

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[integrations]: https://mdxjs.com/getting-started/#integrations

[mit]: https://github.com/mdx-js/mdx/blob/main/packages/node-loader/license

[node-load]: https://nodejs.org/api/module.html#loadurl-context-nextload

[npm]: https://docs.npmjs.com/cli/install

[security]: https://mdxjs.com/getting-started/#security

[sponsors-badge]: https://opencollective.com/unified/sponsors/badge.svg

[support]: https://mdxjs.com/community/support/

[types]: https://mdxjs.com/getting-started/#types

[typescript]: https://www.typescriptlang.org
