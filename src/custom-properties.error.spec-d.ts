describe('custom properties', () => {
  it('rejects unknown custom property values', () => {
    expect(() => {
      const customProps = defineCustomProperties(
        // eslint-disable-next-line @typescript-eslint/no-extraneous-class
        class {
          @property({
            syntax: '*',
            inherits: false,
          })
          static readonly boxShadowColor: unique symbol
        },
      )

      type CustomStyleDeck = StyleDeck<{
        [customProps.boxShadowColor]: 'red' | 'green'
      }>

      assertType<CustomStyleDeck>(
        // @ts-expect-error
        {
          [customProps.boxShadowColor]: 'blue',
        },
      )

      assertType<CustomStyleDeck>(
        // @ts-expect-error
        [
          {
            [customProps.boxShadowColor]: 'blue',
          },
        ],
      )

      assertType<CustomStyleDeck>(
        // @ts-expect-error
        {
          [customProps.boxShadowColor]: {
            default: 'blue',
          },
        },
      )
    }).toThrow(expect.any(MacroError))
  })
})

void 0
import { assertType } from 'vitest'
import { defineCustomProperties } from './custom-properties.ts'
import { describe } from 'vitest'
import { expect } from 'vitest'
import { it } from 'vitest'
import { MacroError } from './macros.ts'
import { property } from './custom-properties.ts'
import type { StyleDeck } from './types.ts'
//
