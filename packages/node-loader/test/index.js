/**
 * @import {MDXModule} from 'mdx/types.js'
 */

import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import * as module from 'node:module'
import {test} from 'node:test'
import {createLoaderSync} from '@mdx-js/node-loader'
import React from 'react'
import {renderToStaticMarkup} from 'react-dom/server'

test('@mdx-js/node-loader', async function (t) {
  await t.test('should expose the public api', async function () {
    assert.deepEqual(Object.keys(await import('@mdx-js/node-loader')).sort(), [
      'createLoader',
      'createLoaderSync',
      'initialize',
      'load'
    ])
    assert.equal(typeof createLoaderSync().load, 'function')
  })

  await t.test('should work', async function () {
    const mdxUrl = new URL('node-loader.mdx', import.meta.url)

    await fs.writeFile(
      mdxUrl,
      'export function Message() { return <>World!</> }\n\n# Hello, <Message />'
    )

    /** @type {MDXModule} */
    let result

    try {
      result = await import(mdxUrl.href)
    } catch (error) {
      const exception = /** @type {NodeJS.ErrnoException} */ (error)

      if (exception.code === 'ERR_UNKNOWN_FILE_EXTENSION') {
        await fs.rm(mdxUrl)

        throw new Error(
          'Please run Node with `--loader=@mdx-js/node-loader` to test the ESM loader',
          {cause: error}
        )
      }

      throw error
    }

    const Content = result.default

    assert.equal(
      renderToStaticMarkup(React.createElement(Content)),
      '<h1>Hello, World!</h1>'
    )

    await fs.rm(mdxUrl)
  })

  await t.test('supports source maps work', async function () {
    const mdxUrl = new URL('crash.mdx', import.meta.url)

    await fs.writeFile(
      mdxUrl,
      '<Throw />\nexport function Throw() { throw new Error("Boom") }\n'
    )

    /** @type {MDXModule} */
    let result

    try {
      result = await import(mdxUrl.href)
    } catch (error) {
      const exception = /** @type {NodeJS.ErrnoException} */ (error)

      if (exception.code === 'ERR_UNKNOWN_FILE_EXTENSION') {
        await fs.rm(mdxUrl)

        throw new Error(
          'Please run Node with `--loader=@mdx-js/node-loader` to test the ESM loader',
          {cause: error}
        )
      }

      throw error
    }

    const Content = result.default

    assert.throws(
      () => renderToStaticMarkup(React.createElement(Content)),
      (error) => {
        assert.ok(error instanceof Error)
        assert.equal(error.message, 'Boom')
        // Source maps are off.
        // The column should be 26, not 8.
        assert.ok(error.stack?.includes('crash.mdx:2:8)'))
        return true
      }
    )

    await fs.rm(mdxUrl)
  })
})

test(
  'createLoaderSync loads MDX and supports synchronous configuration',
  {skip: typeof module.registerHooks !== 'function'},
  async function () {
    const mdxUrl = new URL('sync-loader.mdx', import.meta.url)
    const mdUrl = new URL('sync-loader.note', import.meta.url)
    const jsUrl = new URL('sync-loader-fixture.js', import.meta.url)
    let transformations = 0
    const hooks = module.registerHooks(
      createLoaderSync({
        mdExtensions: ['.note'],
        remarkPlugins: [
          () => () => {
            transformations++
          }
        ]
      })
    )

    try {
      await fs.writeFile(
        mdxUrl,
        'export function Message() { return <>World!</> }\n\n# Hello, <Message />'
      )
      await fs.writeFile(mdUrl, '# Hello, markdown!')
      await fs.writeFile(jsUrl, 'export const value = 42')
      /** @type {MDXModule} */
      const mdx = await import(mdxUrl.href)
      /** @type {MDXModule} */
      const markdown = await import(mdUrl.href)

      assert.equal(
        renderToStaticMarkup(React.createElement(mdx.default)),
        '<h1>Hello, World!</h1>'
      )
      assert.equal(
        renderToStaticMarkup(React.createElement(markdown.default)),
        '<h1>Hello, markdown!</h1>'
      )
      /** @type {{value: number}} */
      const javascript = await import(jsUrl.href)
      assert.equal(javascript.value, 42)
      assert.equal(transformations, 2)
    } finally {
      hooks.deregister()
      await Promise.all(
        [mdxUrl, mdUrl, jsUrl].map((url) => fs.rm(url, {force: true}))
      )
    }
  }
)

test(
  'createLoaderSync rejects asynchronous plugins',
  {skip: typeof module.registerHooks !== 'function'},
  async function () {
    const mdxUrl = new URL('sync-loader-async.mdx', import.meta.url)
    const hooks = module.registerHooks(
      createLoaderSync({
        remarkPlugins: [() => async () => {}]
      })
    )

    try {
      await fs.writeFile(mdxUrl, '# Hello!')
      await assert.rejects(import(mdxUrl.href), /finished async/)
    } finally {
      hooks.deregister()
      await fs.rm(mdxUrl, {force: true})
    }
  }
)
