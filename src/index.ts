export {
  ancestor,
  anySibling,
  type CSSFeatures,
  type CSSProperties,
  defineCustomProperties,
  defineStyleDeck,
  descendant,
  property,
  selector,
  siblingAfter,
  siblingBefore,
  type StyleDeck,
  type AtRule as '~AtRule',
  type AttributeSelector as '~AttributeSelector',
  type CompiledCSSValue as '~CompiledCSSValue',
  type Constructor as '~Constructor',
  type CreateAncestryHook as '~CreateAncestryHook',
  type CSS_HOOK as '~CSS_HOOK',
  type CSSHook as '~CSSHook',
  type CSSSelector as '~CSSSelector',
  type CustomProperties as '~CustomProperties',
  type HookedCSSValue as '~HookedCSSValue',
  mergeAttrs as '~mergeAttrs',
  mergeClass as '~mergeClass',
  mergeClassName as '~mergeClassName',
  mergeProps as '~mergeProps',
  type NonApplicableStringProperties as '~NonApplicableStringProperties',
  type PropertyDefinition as '~PropertyDefinition',
  type PropertySyntax as '~PropertySyntax',
  type PseudoClass as '~PseudoClass',
  type PseudoElement as '~PseudoElement',
  type PseudoElementStyleConfig as '~PseudoElementStyleConfig',
  type SourcedCSSValue as '~SourcedCSSValue',
  type STYLE_CONFIG as '~STYLE_CONFIG',
  type StyleCard as '~StyleCard',
  type StyleConfig as '~StyleConfig',
  toAttrs as '~toAttrs',
}
/** */

void 0
import { ancestor } from './hooks/ancestry'
import { anySibling } from './hooks/ancestry'
import type { AtRule } from './types'
import type { AttributeSelector } from './types'
import type { CompiledCSSValue } from './types'
import type { Constructor } from './custom-properties'
import type { CreateAncestryHook } from './hooks/ancestry'
import type { CSS_HOOK } from './types'
import type { CSSFeatures } from './types'
import type { CSSHook } from './types'
import type { CSSProperties } from './types'
import type { CSSSelector } from './types'
import type { CustomProperties } from './custom-properties'
import { defineCustomProperties } from './custom-properties'
import { defineStyleDeck } from './styledeck'
import { descendant } from './hooks/ancestry'
import type { HookedCSSValue } from './types'
import { mergeAttrs } from './internals'
import { mergeClass } from './internals'
import { mergeClassName } from './internals'
import { mergeProps } from './internals'
import type { NonApplicableStringProperties } from './types'
import { property } from './custom-properties'
import type { PropertyDefinition } from './custom-properties'
import type { PropertySyntax } from './custom-properties'
import type { PseudoClass } from './types'
import type { PseudoElement } from './types'
import type { PseudoElementStyleConfig } from './types'
import { selector } from './hooks/selector'
import { siblingAfter } from './hooks/ancestry'
import { siblingBefore } from './hooks/ancestry'
import type { SourcedCSSValue } from './types'
import type { STYLE_CONFIG } from './types'
import type { StyleCard } from './types'
import type { StyleConfig } from './types'
import type { StyleDeck } from './types'
import { toAttrs } from './internals'
//
