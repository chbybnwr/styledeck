export { defineStyleDeck }
/** */

/**
 * @public
 */
const defineStyleDeck: <const T extends StyleDeck>(styleDeck: T) => T = macro

void 0
import { macro } from './macros.ts'
import type { StyleDeck } from './types.ts'
//
