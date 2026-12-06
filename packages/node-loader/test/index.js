/**
 * @import {MDXModule} from 'mdx/types.js'
 */

import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import {test} from 'node:test'
import React from 'react'
import {renderToStaticMarkup} from 'react-dom/server'

test('@mdx-js/node-loader', async function (t) {
  await t.test('should expose the public api', async function () {
    assert.deepEqual(Object.keys(await import('@mdx-js/node-loader')).sort(), [
      'createLoader',
      'createSyncLoader',
      'initialize',
      'load'
    ])
  })

  await t.test('should create synchronous hooks', async function () {
    const {createSyncLoader} = await import('@mdx-js/node-loader')
    const loader = createSyncLoader()
    const mdxUrl = new URL('sync-direct.mdx', import.meta.url)
    const context = {
      conditions: ['node', 'import', 'default', 'development'],
      format: null,
      importAttributes: {}
    }

    await fs.writeFile(mdxUrl, '# Hello, synchronous hooks!')

    try {
      const result = loader.load(mdxUrl.href, context, function () {
        throw new Error('Unexpected nextLoad call')
      })

      assert.equal(result.format, 'module')
      assert.equal(result.shortCircuit, true)
      assert.equal(typeof result.source, 'string')
      assert.match(String(result.source), /Hello, synchronous hooks!/)
    } finally {
      await fs.rm(mdxUrl)
    }
  })

  await t.test(
    'should pass other URLs through synchronous hooks',
    async function () {
      const {createSyncLoader} = await import('@mdx-js/node-loader')
      const loader = createSyncLoader()
      const fallback = {
        format: 'module',
        shortCircuit: true,
        source: 'export default 1'
      }
      const context = {
        conditions: ['node', 'import', 'default'],
        format: null,
        importAttributes: {}
      }

      const result = loader.load(
        'file:///example.js',
        context,
        function (href, nextContext) {
          assert.equal(href, 'file:///example.js')
          assert.equal(nextContext, context)
          return fallback
        }
      )

      assert.equal(result, fallback)
    }
  )

  await t.test('should support module.registerHooks', async function () {
    const {registerHooks} = await import('node:module')

    /* c8 ignore next 3 -- Node.js before 22.15/23.5 does not support registerHooks. */
    if (!registerHooks) {
      return
    }

    const {createSyncLoader} = await import('@mdx-js/node-loader')
    const hooks = registerHooks(createSyncLoader())
    const mdxUrl = new URL('sync-node-loader.mdx', import.meta.url)

    await fs.writeFile(
      mdxUrl,
      'export function Message() { return <>Synchronous!</> }\n\n# Hello, <Message />'
    )

    try {
      /** @type {MDXModule} */
      const result = await import(mdxUrl.href)
      const Content = result.default

      assert.equal(
        renderToStaticMarkup(React.createElement(Content)),
        '<h1>Hello, Synchronous!</h1>'
      )
    } finally {
      hooks.deregister()
      await fs.rm(mdxUrl)
    }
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
          'Please run Node with `--loader=@mdx-js/node-loader` to test the ESM loader'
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
          'Please run Node with `--loader=@mdx-js/node-loader` to test the ESM loader'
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
