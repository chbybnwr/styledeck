describe('typeof StyleDeck autocomplete', () => {
  it('accepts contextual styles for custom properties', async ({
    annotate,
  }) => {
    expect.hasAssertions()

    await annotate(
      'You need to manually check whether autocomplete for selector like ":focus" works in editor',
    )

    expect(() => {
      const theme = defineVars({
        primary: 'bar',
      })

      assertType<StyleDeck>({
        color: {
          default: null,
          ':focus': 'red',
        },
        [theme.primary]: {
          default: null,
          // FIX: autocomplete not working below
          ':focus': 'ipsum',
        },
        '::before': {
          color: {
            default: null,
            ':focus': 'red',
          },
          [theme.primary]: {
            default: null,
            // FIX: autocomplete not working below
            ':focus': 'ipsum',
          },
        },
      })
    }).toThrow(expect.any(Error))
  })
})

void 0
import { assertType } from 'vitest'
import { defineVars } from '@stylexjs/stylex'
import { describe } from 'vitest'
import { expect } from 'vitest'
import { it } from 'vitest'
import type { StyleDeck } from './types'
//
