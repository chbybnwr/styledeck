export {
  type Constructor,
  type CustomProperties,
  defineCustomProperties,
  property,
  type PropertyDefinition,
  type PropertySyntax,
  //
}
/** */

/**
 * @public
 *
 * @example
 * ```typescript
 * import { property } from 'styledeck'
 *
 * const customProps = defineCustomProperties(
 *   class {
 *     ;@property({
 *       syntax: '*',
 *       inherits: false,
 *     })
 *     static readonly foo = Symbol()
 *   },
 * )
 * ```
 */
const defineCustomProperties: <T extends Constructor>(
  constructor: T,
) => CustomProperties<T> = macro

/**
 * @internal
 */
type CustomProperties<T extends Constructor> = Omit<T, 'prototype'>

/**
 * @public
 */
const property: (
  definition: PropertyDefinition,
) => <T extends symbol>(
  target: unknown,
  context: ClassFieldDecoratorContext<Constructor, T>,
) => (value: T) => T = macro

/**
 * @internal
 */
type PropertyDefinition =
  | {
      syntax: '*'
      inherits: boolean
      initialValue?: string | number
    }
  | {
      syntax: PropertySyntax
      inherits: boolean
      initialValue: string | number
    }

/**
 * @internal
 */
type PropertySyntax =
  | '<angle>'
  | '<color>'
  | '<custom-ident>'
  | '<image>'
  | '<integer>'
  | '<length>'
  | '<length-percentage>'
  | '<number>'
  | '<percentage>'
  | '<resolution>'
  | '<string>'
  | '<time>'
  | '<transform-function>'
  | '<transform-list>'
  | '<url>'
  | (string & {})

/**
 * @internal
 */
type Constructor = new (...args: never[]) => unknown

void 0
import { macro } from './macros'
//
