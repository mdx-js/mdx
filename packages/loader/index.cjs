/**
 * @import {LoaderContext} from 'webpack'
 * @import {Options as Options_} from './lib/index.js' with {'resolution-mode': 'import'}
 */

/**
 * @typedef {Options_} Options
 */

'use strict'

// Note: we can’t export immediately, as TS generates broken types.
// See: mdx-js/mdx#2386.
module.exports = loader

/**
 * Compile MDX to JS with webpack (5+).
 *
 * @todo once webpack supports ESM loaders, remove this wrapper.
 *
 * @this {LoaderContext<unknown>}
 *   Context.
 * @param {string} code
 *   Code.
 * @returns {undefined}
 *   Nothing.
 */
function loader(code) {
  const callback = this.async()
  // Note that `import()` caches, so this should be fast enough.
  import('./lib/index.js').then((module) => {
    return module.loader.call(this, code, callback)
  }, callback)
}
