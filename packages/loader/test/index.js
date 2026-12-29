/**
 * @import {MDXContent} from 'mdx/types.js'
 * @import {VFile} from 'vfile'
 * @import {Configuration, Stats} from 'webpack'
 */

import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import {test} from 'node:test'
import {promisify} from 'node:util'
import {fileURLToPath} from 'node:url'
import React from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import webpackCallback from 'webpack'

// `promisify` cannot infer the overload with a callback.
const webpack =
  /** @type {(options: Configuration) => Promise<Stats | undefined>} */ (
    promisify(webpackCallback)
  )

test('@mdx-js/loader', async function (t) {
  await t.test('should expose the public api', async function () {
    const keys = Object.keys(await import('@mdx-js/loader'))
      .sort()
      // To do: when Node 23 is the lowest baseline,
      // drop this.
      .filter((key) => key !== 'module.exports')

    assert.deepEqual(keys, ['default'])
  })

  await t.test('should work', async function () {
    const folderUrl = new URL('./', import.meta.url)
    const mdxUrl = new URL('webpack.mdx', import.meta.url)
    const jsUrl = new URL('webpack.cjs', import.meta.url)

    await fs.writeFile(
      mdxUrl,
      'export function Message() { return <>World!</> }\n\n# Hello, <Message />'
    )

    const result = await webpack({
      context: fileURLToPath(folderUrl),
      entry: './webpack.mdx',
      mode: 'none',
      module: {rules: [{test: /\.mdx$/, use: ['@mdx-js/loader']}]},
      output: {
        filename: 'webpack.cjs',
        libraryTarget: 'commonjs',
        path: fileURLToPath(folderUrl)
      }
    })

    assert.ok(result)
    assert.ok(!result.hasErrors())

    // One for ESM loading CJS, one for webpack.
    const moduleResult = /** @type {{default: {default: MDXContent}}} */ (
      await import(jsUrl.href + '#' + Math.random())
    )
    const Content = moduleResult.default.default

    assert.equal(
      renderToStaticMarkup(React.createElement(Content)),
      '<h1>Hello, World!</h1>'
    )

    const output = String(await fs.readFile(jsUrl))

    assert.doesNotMatch(
      output,
      /react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_\d+__\.jsxDEV/
    )

    assert.doesNotMatch(output, /\/\/# sourceMappingURL/)

    await fs.rm(mdxUrl)
    await fs.rm(jsUrl)
  })

  await t.test(
    'should support source maps and development mode',
    async function () {
      const folderUrl = new URL('./', import.meta.url)
      const mdxUrl = new URL('webpack.mdx', import.meta.url)
      const jsUrl = new URL('webpack.cjs', import.meta.url)

      await fs.writeFile(
        mdxUrl,
        'export function Message() { return <>World!</> }\n\n# Hello, <Message />'
      )

      const result = await webpack({
        context: fileURLToPath(folderUrl),
        devtool: 'inline-source-map',
        entry: './webpack.mdx',
        mode: 'development',
        module: {rules: [{test: /\.mdx$/, use: ['@mdx-js/loader']}]},
        output: {
          filename: 'webpack.cjs',
          libraryTarget: 'commonjs',
          path: fileURLToPath(folderUrl)
        }
      })

      assert.ok(result)
      assert.ok(!result.hasErrors())

      const output = String(await fs.readFile(jsUrl))

      assert.match(
        output,
        /react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_\d+__\.jsxDEV/
      )

      assert.match(output, /\/\/# sourceMappingURL/)

      await fs.rm(mdxUrl)
      await fs.rm(jsUrl)
    }
  )

  await t.test('should emit an error', async function () {
    const folderUrl = new URL('./', import.meta.url)
    const mdxUrl = new URL('webpack.mdx', import.meta.url)

    await fs.writeFile(mdxUrl, '# Hello, {<Message />')

    const result = await webpack({
      context: fileURLToPath(folderUrl),
      entry: './webpack.mdx',
      mode: 'none',
      module: {rules: [{test: /\.mdx$/, use: ['@mdx-js/loader']}]},
      output: {
        filename: 'webpack.cjs',
        libraryTarget: 'commonjs',
        path: fileURLToPath(folderUrl)
      }
    })

    assert.ok(result)
    const errors = result.toJson().errors || []
    const error = errors[0]

    assert.equal(
      error.message,
      `Module build failed (from ../index.cjs):
webpack.mdx:1:22: Unexpected end of file in expression, expected a corresponding closing brace for \`{\``,
      'received expected error message'
    )

    await fs.rm(mdxUrl)
    await fs.rm(new URL('webpack.cjs', folderUrl))
  })

  await t.test(
    'should support source maps and development mode',
    async function () {
      const folderUrl = new URL('./', import.meta.url)
      const mdxUrl = new URL('webpack.mdx', import.meta.url)
      const jsUrl = new URL('webpack.cjs', import.meta.url)

      await fs.writeFile(
        mdxUrl,
        'export function Message() { return <>World!</> }\n\n# Hello, <Message />'
      )

      const result = await webpack({
        context: fileURLToPath(folderUrl),
        devtool: 'inline-source-map',
        entry: './webpack.mdx',
        mode: 'development',
        module: {rules: [{test: /\.mdx$/, use: ['@mdx-js/loader']}]},
        output: {
          filename: 'webpack.cjs',
          libraryTarget: 'commonjs',
          path: fileURLToPath(folderUrl)
        }
      })

      assert.ok(result)
      assert.ok(!result.hasErrors())

      const output = String(await fs.readFile(jsUrl))

      assert.match(
        output,
        /react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_\d+__\.jsxDEV/
      )

      assert.match(output, /\/\/# sourceMappingURL/)

      await fs.rm(mdxUrl)
      await fs.rm(jsUrl)
    }
  )

  await t.test('should create one processor per config', async function () {
    const folderUrl = new URL('./', import.meta.url)
    const mdxUrl = new URL('webpack.mdx', import.meta.url)
    const calls = {one: 0, two: 0}

    await fs.writeFile(mdxUrl, '')

    await webpack({
      context: fileURLToPath(folderUrl),
      entry: ['./webpack.mdx?0', './webpack.mdx?1', './webpack.mdx?2'],
      mode: 'none',
      module: {
        rules: [one, one, two].map(function (plugin, index) {
          return {
            loader: '@mdx-js/loader',
            options: {remarkPlugins: [plugin]},
            resourceQuery: '?' + index
          }
        })
      },
      output: {filename: 'webpack.cjs', path: fileURLToPath(folderUrl)}
    })

    await fs.rm(mdxUrl)
    await fs.rm(new URL('webpack.cjs', folderUrl))

    assert.deepEqual(calls, {one: 1, two: 1})

    function one() {
      calls.one++
    }

    function two() {
      calls.two++
    }
  })

  await t.test('should log messages', async function () {
    const folderUrl = new URL('./', import.meta.url)
    const mdxUrl = new URL('webpack.mdx', import.meta.url)

    await fs.writeFile(mdxUrl, '')

    const result = await webpack({
      context: fileURLToPath(folderUrl),
      entry: './webpack.mdx',
      mode: 'none',
      module: {
        rules: [
          {
            loader: '@mdx-js/loader',
            options: {remarkPlugins: [plugin]},
            test: /\.mdx$/
          }
        ]
      },
      output: {filename: 'webpack.cjs', path: fileURLToPath(folderUrl)}
    })

    await fs.rm(mdxUrl)
    await fs.rm(new URL('webpack.cjs', folderUrl))

    const logging = result?.toJson({logging: 'log'}).logging || {}
    const prefix = fileURLToPath(mdxUrl) + ':1:1: '

    assert.deepEqual(
      Object.values(logging)[0].entries.map((d) => [d.type, d.message]),
      [
        ['info', prefix + 'a'],
        ['warn', prefix + 'b (c:d)'],
        ['log', '  cause: Error: e'],
        ['log', '  note: f'],
        ['log', '  url: g']
      ]
    )

    function plugin() {
      /** @type {(tree: unknown, file: VFile) => undefined} */
      return function (_, file) {
        file.info('a')
        const cause = new Error('e')
        const message = file.message('b', {cause, ruleId: 'd', source: 'c'})
        message.note = 'f'
        message.url = 'g'
      }
    }
  })

  await t.test('should throw for `renderer`', async function () {
    const folderUrl = new URL('./', import.meta.url)
    const mdxUrl = new URL('webpack.mdx', import.meta.url)

    await fs.writeFile(mdxUrl, '\ta')

    const result = await webpack({
      context: fileURLToPath(folderUrl),
      entry: './webpack.mdx',
      mode: 'none',
      module: {
        rules: [
          {
            test: /\.mdx$/,
            use: [{loader: '@mdx-js/loader', options: {renderer: '?'}}]
          }
        ]
      },
      output: {
        filename: 'webpack.cjs',
        libraryTarget: 'commonjs',
        path: fileURLToPath(folderUrl)
      }
    })

    assert.ok(result)
    const errors = result.toJson().errors || []
    const error = errors[0]

    assert.match(error.message, /`options.renderer` is no longer supported/)

    await fs.rm(mdxUrl)
    await fs.rm(new URL('webpack.cjs', folderUrl))
  })
})
