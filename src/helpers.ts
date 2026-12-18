export { cssVar }
/** */

function cssVar(identifier: symbol | string, fallback?: string): string {
  if (typeof identifier !== 'string') {
    throw new TypeError(
      'symbolic css custom property must be compiled to string',
    )
  }

  let x

  x = identifier
  x = x.startsWith('var(') && x.endsWith(')') ? x : `var(${x})`
  x = fallback == null ? x : x.replace(/\)$/u, `, ${fallback})`)

  return x
}

void 0
//
