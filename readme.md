[![MDX][githubusercontent-logo]][mdxjs]

# Markdown for the component era

[![Build][badge-build-image]][badge-build-url]
[![Coverage][badge-coverage-image]][badge-coverage-url]

[MDX][mdxjs] is an authorable format that lets you seamlessly write JSX in
your markdown documents.
You can import components, such as interactive charts or alerts, and embed them
within your content.
This makes writing long-form content with components a blast.
🚀

```mdx
import {Chart} from './snowfall.js'
export const year = 2013

# Last year’s snowfall

In {year}, the snowfall was above average.
It was followed by a warm spring which caused
flood conditions in many of the nearby rivers.

<Chart year={year} color="#fcb32c" />
```

See [§ What is MDX][mdxjs-docs-what-is-mdx] for more info on the format.
See [§ Playground][mdxjs-playground] to try it out.

## What is this?

This GitHub repository contains several packages for compiling the MDX format to
JavaScript, integrating with bundlers such as webpack and Rollup, and for using
it with frameworks such as React, Preact, and Vue.

See [§ Getting started][mdxjs-docs-getting-started] for how to integrate
MDX into your project.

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

## Sponsor

See [§ Sponsor][mdxjs-community-sponsor] on our website for how to help
financially.

<table>
<tr valign="middle">
<td width="20%" align="center" rowspan="2" colspan="2">
  <a href="https://vercel.com">Vercel</a><br><br>
  <a href="https://vercel.com"><img src="https://avatars1.githubusercontent.com/u/14985020?s=256&v=4" width="128"></a>
</td>
<td width="20%" align="center" rowspan="2" colspan="2">
  <a href="https://www.gatsbyjs.com">Gatsby</a><br><br>
  <a href="https://www.gatsbyjs.com"><img src="https://avatars1.githubusercontent.com/u/12551863?s=256&v=4" width="128"></a>
</td>
<td width="20%" align="center" rowspan="2" colspan="2">
  <a href="https://motif.land">Motif</a><br><br>
  <a href="https://motif.land"><img src="https://avatars1.githubusercontent.com/u/74457950?s=256&v=4" width="128"></a>
</td>
<td width="20%" align="center" rowspan="2" colspan="2">
  <a href="https://www.hashicorp.com">HashiCorp</a><br><br>
  <a href="https://www.hashicorp.com"><img src="https://avatars1.githubusercontent.com/u/761456?s=256&v=4" width="128"></a>
</td>
<td width="20%" align="center" rowspan="2" colspan="2">
  <a href="https://www.gitbook.com">GitBook</a><br><br>
  <a href="https://www.gitbook.com"><img src="https://avatars1.githubusercontent.com/u/7111340?s=256&v=4" width="128"></a>
</td>
</tr>
<tr valign="middle"></tr>
<tr valign="middle">
<td width="20%" align="center" rowspan="2" colspan="2">
  <a href="https://americanexpress.io">American Express</a><br><br>
  <a href="https://americanexpress.io"><img src="https://avatars1.githubusercontent.com/u/3853301?s=256&v=4" width="128"></a>
</td>
<td width="20%" align="center" rowspan="2" colspan="2">
  <a href="https://www.netlify.com">Netlify</a><br><br>
  <!--OC has a sharper image-->
  <a href="https://www.netlify.com"><img src="https://images.opencollective.com/netlify/4087de2/logo/256.png" width="128"></a>
</td>
<td width="10%" align="center">
  <a href="https://themeisle.com">ThemeIsle</a><br><br>
  <a href="https://themeisle.com"><img src="https://avatars1.githubusercontent.com/u/58979018?s=128&v=4" width="64"></a>
</td>
<td width="10%" align="center">
  <a href="https://mochajs.org">Mocha</a><br><br>
  <a href="https://mochajs.org"><img src="https://avatars1.githubusercontent.com/u/8770005?s=128&v=4" width="64"></a>
</td>
<td width="10%" align="center">
  <a href="https://www.val.town">Val Town</a><br><br>
  <a href="https://www.val.town"><img src="https://avatars1.githubusercontent.com/u/114268765?s=128&v=4" width="64"></a>
</td>
<td width="10%" align="center">
  <a href="https://expo.dev">Expo</a><br><br>
  <a href="https://expo.dev"><img src="https://avatars1.githubusercontent.com/u/12504344?s=128&v=4" width="64"></a>
</td>
<td width="10%" align="center">
  <a href="https://markdown.space">Markdown Space</a><br><br>
  <a href="https://markdown.space"><img src="https://images.opencollective.com/markdown-space/e1038ed/logo/128.png" width="64"></a>
</td>
<td width="10%" align="center">
  <a href="https://mintlify.com">Mintlify</a><br><br>
  <a href="https://mintlify.com"><img src="https://avatars1.githubusercontent.com/u/93011474?s=128&v=4" width="64"></a>
</td>
</tr>
<tr valign="middle">
<td width="10%" align="center">
  <a href="https://gusto.com">Gusto</a><br><br>
  <a href="https://gusto.com"><img src="https://avatars1.githubusercontent.com/u/3697270?s=128&v=4" width="64"></a>
</td>
<td width="10%" align="center">
  Boost Note<br><br>
  <img src="https://images.opencollective.com/boosthub/6318083/logo/128.png" width="64">
</td>
<td width="10%" align="center">
  <a href="https://torutek.com">Torutek</a><br><br>
  <a href="https://torutek.com"><img src="https://images.opencollective.com/torutek/logo/128.png" width="64"></a>
</td>
<td width="10%" align="center">
  <a href="https://stackblitz.com">StackBlitz</a><br><br>
  <a href="https://stackblitz.com"><img src="https://avatars1.githubusercontent.com/u/28635252?s=128&v=4" width="64"></a>
</td>
<td width="10%" align="center">
  <a href="https://www.holloway.com">Holloway</a><br><br>
  <a href="https://www.holloway.com"><img src="https://avatars1.githubusercontent.com/u/35904294?s=128&v=4" width="64"></a>
</td>
<td width="10%" align="center">
  <a href="https://www.coinbase.com">Coinbase</a><br><br>
  <a href="https://www.coinbase.com"><img src="https://avatars1.githubusercontent.com/u/1885080?s=128&v=4" width="64"></a>
</td>
</tr>
<tr valign="middle">
<td width="100%" align="center" colspan="10">
  <br>
  <a href="https://opencollective.com/unified"><strong>You?</strong></a>
  <br><br>
</td>
</tr>
</table>

## License

[MIT][file-license] © Compositor and [Vercel][]

<!-- Definitions -->

[badge-build-image]: https://github.com/mdx-js/mdx/workflows/main/badge.svg

[badge-build-url]: https://github.com/mdx-js/mdx/actions

[badge-coverage-image]: https://img.shields.io/codecov/c/github/mdx-js/mdx.svg

[badge-coverage-url]: https://codecov.io/github/mdx-js/mdx

[file-license]: license

[githubusercontent-logo]: https://raw.githubusercontent.com/mdx-js/.github/5a63e56/image/cover.svg?sanitize=true

[health-coc]: https://github.com/mdx-js/.github/blob/main/code-of-conduct.md

[mdxjs]: https://mdxjs.com

[mdxjs-community-contribute]: https://mdxjs.com/community/contribute/

[mdxjs-community-sponsor]: https://mdxjs.com/community/sponsor/

[mdxjs-community-support]: https://mdxjs.com/community/support/

[mdxjs-docs-getting-started]: https://mdxjs.com/docs/getting-started/

[mdxjs-docs-getting-started-security]: https://mdxjs.com/docs/getting-started/#security

[mdxjs-docs-what-is-mdx]: https://mdxjs.com/docs/what-is-mdx/

[mdxjs-playground]: https://mdxjs.com/playground/

[vercel]: https://vercel.com
