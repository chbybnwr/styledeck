export { customProps }
/** */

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

void 0
import { defineCustomProperties } from '../custom-properties'
import { property } from '../custom-properties'
//
