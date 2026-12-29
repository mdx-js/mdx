/**
 * @import {CompileOptions} from '@mdx-js/mdx'
 * @import {Compatible, VFile} from 'vfile'
 * @import {VFileMessage} from 'vfile-message'
 * @import {Compiler as WebpackCompiler, LoaderContext} from 'webpack'
 */

/**
 * @typedef {Omit<CompileOptions, 'SourceMapGenerator' | 'development'>} Options
 *   Configuration.
 *
 *   Options are the same as `CompileOptions` from `@mdx-js/mdx` with the
 *   exception that the `SourceMapGenerator` and `development` options are
 *   supported based on how you configure webpack.
 *   You cannot pass them manually.
 *
 * @callback Process
 *   Process.
 * @param {Compatible} vfileCompatible
 *   Input.
 * @returns {Promise<VFile>}
 *   File.
 */

import {Buffer} from 'node:buffer'
import path from 'node:path'
import {isDeepStrictEqual} from 'node:util'
import {createFormatAwareProcessors} from '@mdx-js/mdx/internal-create-format-aware-processors'
import {SourceMapGenerator} from 'source-map'

// Note: the cache is heavily inspired by:
// <https://github.com/TypeStrong/ts-loader/blob/5c030bf/src/instance-cache.ts>
const marker = /** @type {WebpackCompiler} */ ({})
/** @type {WeakMap<WebpackCompiler, Map<CompileOptions, Process>>} */
const cache = new WeakMap()

const fields = /** @type {const} */ (['cause', 'note', 'url'])

/**
 * Compile MDX to JS with webpack (5+).
 *
 * See `index.cjs`, which wraps this, because webpack loaders must currently
 * be CommonJS.
 *
 * @this {LoaderContext<unknown>}
 *   Context.
 * @param {string} value
 *   Value.
 * @param {LoaderContext<unknown>['callback']} callback
 *   Callback.
 * @returns {undefined}
 *   Nothing.
 */
export function loader(value, callback) {
  const options = /** @type {CompileOptions} */ (this.getOptions())
  const config = {
    SourceMapGenerator: this.sourceMap ? SourceMapGenerator : undefined,
    development: this.mode === 'development',
    ...options
  }
  /* c8 ignore next -- some loaders set `undefined` (see `TypeStrong/ts-loader`). */
  const compiler = this._compiler || marker

  // To do: next major: remove.
  if ('renderer' in config) {
    callback(
      new Error(
        '`options.renderer` is no longer supported. Please see <https://mdxjs.com/migrating/v2/> for more information'
      )
    )
    return
  }

  let map = cache.get(compiler)

  if (!map) {
    map = new Map()
    cache.set(compiler, map)
  }

  let process = Array.from(map).find(function (d) {
    return isDeepStrictEqual(d[0], config)
  })?.[1]

  if (!process) {
    process = createFormatAwareProcessors(config).process
    map.set(config, process)
  }

  const context = this.context
  const filePath = this.resourcePath
  /* c8 ignore next -- `thread-loader@3` has no `getLogger`. */
  const logger = this.getLogger ? this.getLogger() : console

  process({value, path: filePath}).then(
    function (file) {
      for (const message of file.messages) log(logger, message)

      callback(
        undefined,
        Buffer.from(file.value),
        // @ts-expect-error: `webpack` is not compiled with `exactOptionalPropertyTypes`,
        // so it does not allow `sourceRoot` in `file.map` to be `undefined` here.
        file.map || undefined
      )
    },
    /**
     * @param {VFileMessage} error
     *   Error.
     * @returns {undefined}
     *   Nothing.
     */
    function (error) {
      const fpath = path.relative(context, filePath)
      error.message = `${fpath}:${error.name}: ${error.message}`
      callback(error)
    }
  )
}

/**
 * @param {Pick<Console, 'info' | 'log' | 'warn'>} logger
 *   Logger.
 * @param {VFileMessage} message
 *   Message.
 * @returns {undefined}
 *   Nothing.
 */
function log(logger, message) {
  const level = typeof message.fatal === 'boolean' ? 'warn' : 'info'
  const id = [message.source, message.ruleId].filter(Boolean).join(':')
  logger[level](
    message.name + ': ' + message.reason + (id ? ' (' + id + ')' : '')
  )

  // Shown with `stats.logging: 'log'`.
  for (const field of fields) {
    if (message[field]) logger.log('  ' + field + ': ' + message[field])
  }
}
