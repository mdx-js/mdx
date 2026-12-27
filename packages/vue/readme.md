# `@mdx-js/vue`

[![Build][badge-build-image]][badge-build-url]
[![Coverage][badge-coverage-image]][badge-coverage-url]
[![Downloads][badge-downloads-image]][badge-downloads-url]
[![Size][badge-size-image]][badge-size-url]

Vue context for MDX.

<!-- more -->

## Contents

* [What is this?](#what-is-this)
* [When should I use this?](#when-should-i-use-this)
* [Install](#install)
* [Use](#use)
* [API](#api)
  * [`MDXProvider`](#mdxprovider)
  * [`Props`](#props)
  * [`useMDXComponents()`](#usemdxcomponents)
* [Compatibility](#compatibility)
* [Security](#security)
* [Contribute](#contribute)
* [License](#license)

## What is this?

This package is a *context* based components provider for combining Vue with
MDX.

## When should I use this?

This package is **not needed** for MDX to work with Vue.
See [¶ MDX provider in § Using MDX][mdxjs-docs-using-mdx-provider] for when and
how to use an MDX provider.

## Install

This package is [ESM only][github-gist-esm].
In Node.js (version 16+),
install with [npm][npmjs-install]:

```sh
npm install @mdx-js/vue
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import {MDXProvider} from 'https://esm.sh/@mdx-js/vue@3?bundle'
</script>
```

## Use

```tsx
import {MDXProvider} from '@mdx-js/vue'
import {createApp} from 'vue'
import Post from './post.mdx'
// ^-- Assumes an integration is used to compile MDX to JS, such as
// `@mdx-js/esbuild`, `@mdx-js/loader`, `@mdx-js/node-loader`, or
// `@mdx-js/rollup`, and that it is configured with
// `options.providerImportSource: '@mdx-js/vue'`.

createApp({
  data() {
    return {components: {h1: 'h2'}}
  },
  template: '<MDXProvider v-bind:components="components"><Post /></MDXProvider>',
  components: {MDXProvider, Post}
})
```

> 👉 **Note**: you don’t have to use `MDXProvider` and can pass components
> directly:
>
> ```diff
> -createApp({
> -  data() {
> -    return {components: {h1: 'h2'}}
> -  },
> -  template: '<MDXProvider v-bind:components="components"><Post /></MDXProvider>',
> -  components: {MDXProvider, Post}
> -})
> +createApp(Post, {components: {h1: 'h2'}})
> ```

See [¶ Vue in § Getting started][mdxjs-docs-getting-started-vue] for how to get
started with MDX and Vue.
See [¶ MDX provider in § Using MDX][mdxjs-docs-using-mdx-provider] for how to
use an MDX provider.

## API

This package exports the identifiers [`MDXProvider`][api-mdx-provider] and
[`useMDXComponents`][api-use-mdx-components].
There is no default export.
It exports the additional [TypeScript][] type
[`Props`][api-props].

For types to work,
make sure the TypeScript `JSX` namespace is typed.
This is done by installing and using the types of your framework,
such as [`vue`][github-vue],
then augmenting the `mdx/types.js` module.
See [§ Types][mdxjs-docs-getting-started-types] on our website for information.

### `MDXProvider`

Provider for MDX context (`Component` from `vue`).

Accepts [`Props`][api-props].

### `Props`

Configuration for [`MDXProvider`][api-mdx-provider] (TypeScript type).

###### Fields

* `components` ([`MDXComponents` from `mdx/types.js`][github-types-mdx],
  optional)
  — additional components to use

### `useMDXComponents()`

Get current components from the MDX Context.

###### Parameters

There are no parameters.

###### Returns

Current components ([`MDXComponents` from
`mdx/types.js`][github-types-mdx]).

## Compatibility

Projects maintained by the unified collective are compatible with maintained
versions of Node.js.

When we cut a new major release,
we drop support for unmaintained versions of Node.
This means we try to keep the current release line,
`@mdx-js/vue@3`,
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

[api-mdx-provider]: #mdxprovider

[api-props]: #props

[api-use-mdx-components]: #usemdxcomponents

[badge-build-image]: https://github.com/mdx-js/mdx/workflows/main/badge.svg

[badge-build-url]: https://github.com/mdx-js/mdx/actions

[badge-coverage-image]: https://img.shields.io/codecov/c/github/mdx-js/mdx.svg

[badge-coverage-url]: https://codecov.io/github/mdx-js/mdx

[badge-downloads-image]: https://img.shields.io/npm/dm/@mdx-js/vue.svg

[badge-downloads-url]: https://www.npmjs.com/package/@mdx-js/vue

[badge-size-image]: https://img.shields.io/bundlejs/size/@mdx-js/vue

[badge-size-url]: https://bundlejs.com/?q=@mdx-js/vue

[esmsh]: https://esm.sh

[file-license]: https://github.com/mdx-js/mdx/blob/main/packages/vue/license

[github-gist-esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[github-types-mdx]: https://github.com/DefinitelyTyped/DefinitelyTyped/blob/HEAD/types/mdx/types.d.ts

[github-vue]: https://github.com/vuejs/core

[health-coc]: https://github.com/mdx-js/.github/blob/main/code-of-conduct.md

[mdxjs-community-contribute]: https://mdxjs.com/community/contribute/

[mdxjs-community-support]: https://mdxjs.com/community/support/

[mdxjs-docs-getting-started-security]: https://mdxjs.com/docs/getting-started/#security

[mdxjs-docs-getting-started-types]: https://mdxjs.com/docs/getting-started/#types

[mdxjs-docs-getting-started-vue]: https://mdxjs.com/docs/getting-started/#vue

[mdxjs-docs-using-mdx-provider]: https://mdxjs.com/docs/using-mdx/#mdx-provider

[npmjs-install]: https://docs.npmjs.com/cli/install

[typescript]: https://www.typescriptlang.org

[vercel]: https://vercel.com
