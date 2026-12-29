/**
 * @import {Program} from 'estree-jsx'
 * @import {Scope} from 'estree-util-scope'
 */

import {createVisitors} from 'estree-util-scope'
import {walk} from 'estree-walker'

/**
 * @param {Program} tree
 *   Tree.
 * @returns {Array<Scope>}
 *   All scopes, top-level first.
 */
export function getScopes(tree) {
  const visitors = createVisitors()
  /** @type {Set<Scope>} */
  const scopes = new Set()

  walk(tree, {
    enter(node) {
      visitors.enter(node)
      scopes.add(visitors.scopes[visitors.scopes.length - 1])

      // `export {a as b}` turns into `const b = a` in `function-body`.
      if (node.type === 'ExportNamedDeclaration') {
        for (const {exported} of node.specifiers) {
          if ('name' in exported) visitors.scopes[0].defined.push(exported.name)
        }
      }
    },
    leave: visitors.exit
  })

  return [...scopes]
}
