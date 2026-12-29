/**
 * @import {Scope} from 'estree-util-scope'
 */

/**
 * Generate a unique name, and define it in the top-level scope.
 *
 * @param {ReadonlyArray<Scope>} scopes
 *   Scopes.
 * @param {string} name
 *   Preferred name.
 * @returns {string}
 *   Unique name: `a`, or `a2` and such if that’s already used.
 */
export function generateName(scopes, name) {
  let result = name
  let index = 1

  while (scopes.some((d) => d.defined.includes(result))) {
    result = name + ++index
  }

  scopes[0].defined.push(result)
  return result
}
