export { selector }
/** */

/**
 * @public
 */
const selector: (
  selector: CSSSelector,
  ...selectors: CSSSelector[]
) => CSSHook = macro

void 0
import type { CSSHook } from '../types'
import type { CSSSelector } from '../types'
import { macro } from '../macros'
//
