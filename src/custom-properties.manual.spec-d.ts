describe('typeof StyleDeck autocomplete', () => {
  it('accepts contextual styles for custom properties', async ({
    annotate,
  }) => {
    expect.hasAssertions()

    await annotate(
      'You need to manually check whether autocomplete for selector like ":focus" works in editor',
    )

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

      assertType<
        StyleDeck<{
          [customProps.boxShadowColor]?: string
        }>
      >({
        [customProps.boxShadowColor]: {
          default: null,
          ':focus': 'red',
        },
      })

      assertType<
        StyleDeck<{
          '::before'?: {
            [customProps.boxShadowColor]?: string
          }
        }>
      >({
        '::before': {
          [customProps.boxShadowColor]: {
            default: null,
            ':focus': 'red',
          },
        },
      })
    }).toThrow(expect.any(MacroError))
  })
})

void 0
import { assertType } from 'vitest'
import { defineCustomProperties } from './custom-properties'
import { describe } from 'vitest'
import { expect } from 'vitest'
import { it } from 'vitest'
import { MacroError } from './macros'
import { property } from './custom-properties'
import type { StyleDeck } from './types'
//
