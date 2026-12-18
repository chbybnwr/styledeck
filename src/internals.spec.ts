describe(mergeClass, () => {
  it('merges class attribute', () => {
    expect(
      mergeClass('foo bar', {
        class: 'quux',
        style: 'color: red;',
        'data-style-src': 'xxx',
      }),
    ).toStrictEqual({
      class: 'foo bar quux',
      style: 'color: red;',
      'data-style-src': 'xxx',
    })

    expect(mergeClass('foo bar', {})).toStrictEqual({
      class: 'foo bar',
    })
  })
})

describe(mergeClassName, () => {
  it('merges class property', () => {
    expect(
      mergeClassName('foo bar', {
        className: 'quux',
        style: {
          color: 'red',
        },
        'data-style-src': 'xxx',
      }),
    ).toStrictEqual({
      className: 'foo bar quux',
      style: {
        color: 'red',
      },
      'data-style-src': 'xxx',
    })

    expect(mergeClassName('foo bar', {})).toStrictEqual({
      className: 'foo bar',
    })
  })
})

describe(mergeAttrs, () => {
  it('returns attrs', () => {
    expect(
      mergeAttrs(
        {
          class: 'foo',
        },
        {
          class: 'bar',
        },
      ),
    ).toStrictEqual({
      class: 'foo bar',
    })

    expect(
      mergeAttrs(
        {
          class: 'foo',
        },
        {},
      ),
    ).toStrictEqual({
      class: 'foo',
    })

    expect(
      mergeAttrs(
        {},
        {
          class: 'bar',
        },
      ),
    ).toStrictEqual({
      class: 'bar',
    })

    const idSymbol = Symbol('id')

    expect(
      mergeAttrs(
        {
          class: 'foo',
          id: idSymbol,
        },
        {
          class: 'bar',
        },
      ),
    ).toStrictEqual({
      class: 'foo bar',
      id: idSymbol,
    })
  })

  it('preserves original class and warns when class is not a string', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(noop)
    const classSymbol = Symbol('class')

    expect(
      mergeAttrs(
        {
          class: classSymbol,
        },
        {
          class: 'bar',
        },
      ),
    ).toStrictEqual({
      class: classSymbol,
    })

    expect(warnSpy).toHaveBeenCalledWith(
      '[styledeck/unapplied-styles] "bar": original class value is not a string',
    )

    warnSpy.mockRestore()
  })
})

describe(mergeProps, () => {
  it('returns props', () => {
    expect(
      mergeProps(
        {
          className: 'foo',
        },
        {
          className: 'bar',
        },
      ),
    ).toStrictEqual({
      className: 'foo bar',
    })
  })
})

describe(toAttrs, () => {
  it('returns attrs', () => {
    expect(
      toAttrs({
        '--foo': 'initial',
        '--fooBar': 'initial',
      }),
    ).toStrictEqual({
      style: '--foo:initial;--fooBar:initial',
    })

    expect(toAttrs({})).toStrictEqual({})
  })
})

void 0
import { describe } from 'vitest'
import { expect } from 'vitest'
import { it } from 'vitest'
import { mergeAttrs } from './internals.ts'
import { mergeClass } from './internals.ts'
import { mergeClassName } from './internals.ts'
import { mergeProps } from './internals.ts'
import { noop } from 'es-toolkit'
import { toAttrs } from './internals.ts'
import { vi } from 'vitest'
//
