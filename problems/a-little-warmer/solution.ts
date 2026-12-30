function solve(input: string) {
  const [, k, ...springs] = input.trim().split(/\s+/).map(Number)

  let size = 1
  while (size <= springs.reduce((most, degrees) => Math.max(most, degrees))) size *= 2
  const tree = new Int32Array(2 * size)

  const largest = (from: number, to: number) => {
    let result = 0
    for (from += size, to += size; from < to; from >>= 1, to >>= 1) {
      if (from & 1) result = Math.max(result, tree[from++])
      if (to & 1) result = Math.max(result, tree[--to])
    }
    return result
  }

  for (const degrees of springs) {
    const baths = largest(Math.max(0, degrees - k), degrees) + 1
    tree[size + degrees] = baths
    for (let at = (size + degrees) >> 1; at > 0 && tree[at] < baths; at >>= 1) tree[at] = baths
  }

  return tree[1]
}
