export { mergeAttrs }
export { mergeClass }
export { mergeClassName }
export { mergeProps }
/** */

/**
 * @internal
 */
function mergeAttrs(
  originalAttrs: Record<string, unknown>,
  compiledAttrs: Record<string, unknown>,
  classKey = 'class',
): Record<string, unknown> {
  // eslint-disable-next-line unicorn/no-unreadable-object-destructuring
  const { [classKey]: originalClass } = originalAttrs
  const { [classKey]: compiledClass, ...restCompiledAttrs } = compiledAttrs

  if (typeof originalClass === 'string') {
    return Object.fromEntries(
      Object.entries(originalAttrs).flatMap(([key, value]) => {
        if (key === classKey) {
          return [
            [
              key,
              typeof compiledClass === 'string'
                ? `${originalClass} ${compiledClass}`
                : originalClass,
            ],
            ...Object.entries(restCompiledAttrs),
          ]
        }

        return [[key, value]]
      }),
    )
  }

  if (typeof compiledClass === 'string' && originalClass != null) {
    console.warn(
      `[styledeck/unapplied-styles] "${compiledClass}": original class value is not a string`,
    )

    return originalAttrs
  }

  return {
    ...originalAttrs,
    ...compiledAttrs,
  }
}

/**
 * @internal
 */
function mergeProps(
  original: Record<string, unknown>,
  compiled: Record<string, unknown>,
): Record<string, unknown> {
  return mergeAttrs(original, compiled, 'className')
}

/**
 * @internal
 */
function mergeClass(
  originalClass: string,
  compiledAttrs: Record<string, unknown>,
  classKey = 'class',
): Record<string, unknown> {
  const { [classKey]: compiledClass, ...restCompiledAttrs } = compiledAttrs

  return {
    [classKey]: [
      originalClass,
      ...(typeof compiledClass === 'string' ? [compiledClass] : []),
    ].join(' '),
    ...restCompiledAttrs,
  }
}

/**
 * @internal
 */
function mergeClassName(
  originalClass: string,
  compiledProps: Record<string, unknown>,
): Record<string, unknown> {
  return mergeClass(originalClass, compiledProps, 'className')
}

void 0
//
