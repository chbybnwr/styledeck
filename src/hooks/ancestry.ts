export { ancestor }
export { anySibling }
export { descendant }
export { siblingAfter }
export { siblingBefore }
export type { CreateAncestryHook }
/** */

/**
 * @public
 */
const ancestor: CreateAncestryHook = macro

/**
 * @public
 */
const anySibling: CreateAncestryHook = macro

/**
 * @public
 */
const descendant: CreateAncestryHook = macro

/**
 * @public
 */
const siblingAfter: CreateAncestryHook = macro

/**
 * @public
 */
const siblingBefore: CreateAncestryHook = macro

/**
 * @internal
 */
type CreateAncestryHook = (
  marker: StyleXMarker,
  ...selectors: CSSSelector[]
) => CSSHook

void 0
import type { CSSHook } from '../types'
import type { CSSSelector } from '../types'
import { macro } from '../macros'
import type { StyleXMarker } from '@stylexjs/stylex'
//
