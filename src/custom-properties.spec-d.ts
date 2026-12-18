describe('custom properties', () => {
  it('works', () => {
    assertType<StyleDeck>(
      defineStyleDeck({
        [customProps.boxShadowColor]: 'red',
      } satisfies StyleDeck),
    )

    assertType<StyleDeck>(
      defineStyleDeck([
        {
          [customProps.boxShadowColor]: 'blue',
        },
      ] satisfies StyleDeck),
    )

    assertType<
      StyleDeck<{
        [customProps.boxShadowColor]: 'red' | 'blue'
      }>
    >(
      defineStyleDeck({
        [customProps.boxShadowColor]: 'red',
      } as const satisfies StyleDeck),
    )

    assertType<
      StyleDeck<{
        [customProps.boxShadowColor]: 'red' | 'blue'
      }>
    >(
      defineStyleDeck([
        {
          [customProps.boxShadowColor]: 'red',
        },
      ] as const satisfies StyleDeck),
    )
  })
})

void 0
import { assertType } from 'vitest'
import { customProps } from './test/custom-properties.stylex.ts'
import { defineStyleDeck } from './styledeck.ts'
import { describe } from 'vitest'
import { it } from 'vitest'
import type { StyleDeck } from './types.ts'
//
