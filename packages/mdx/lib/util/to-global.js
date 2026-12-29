/**
 * @import {Identifier, MemberExpression} from 'estree-jsx'
 * @import {Scope} from 'estree-util-scope'
 */

import {toIdOrMemberExpression} from './estree-util-to-id-or-member-expression.js'

/**
 * @param {ReadonlyArray<Scope>} scopes
 *   Scopes.
 * @param {string} name
 *   Name of global.
 * @returns {Identifier | MemberExpression}
 *   Reference to the global, through `globalThis` if `name` is shadowed.
 */
export function toGlobal(scopes, name) {
  return toIdOrMemberExpression(
    scopes[0].defined.includes(name) ? ['globalThis', name] : [name]
  )
}
