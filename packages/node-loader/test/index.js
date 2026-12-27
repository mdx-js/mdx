/**
 * @import {MDXModule} from 'mdx/types.js'
 */

import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import module from 'node:module'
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

  await t.test(
    'should support `createLoaderSync`',
    {skip: !module.registerHooks},
    async function () {
      // Use a different extension, as `--loader` already handles `.mdx`.
      const url = new URL('node-loader.sync', import.meta.url)
      module.registerHooks(createLoaderSync({mdxExtensions: ['.sync']}))

      await fs.writeFile(url, 'import "react-dom/client"\n\n# Hi')
      /** @type {MDXModule} */
      const result = await import(url.href)
      await fs.rm(url)

      assert.equal(
        renderToStaticMarkup(React.createElement(result.default)),
        '<h1>Hi</h1>'
      )
    }
  )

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
