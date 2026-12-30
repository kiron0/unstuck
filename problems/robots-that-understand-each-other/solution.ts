function solve(input: string) {
  const [, ...robots] = input.trim().split(/\s+/).map(Number)
  const most = Math.max(2, robots.reduce((one, other) => Math.max(one, other)))
  const smallest = new Int32Array(most + 1)
  for (let prime = 2; prime <= most; prime++) {
    if (smallest[prime]) continue
    for (let i = prime; i <= most; i += prime) smallest[i] ||= prime
  }

  const parent = Array.from({ length: most + 1 + robots.length }, (_, i) => i)
  const find = (item: number) => {
    while (parent[item] !== item) item = parent[item] = parent[parent[item]]
    return item
  }

  robots.forEach((number, i) => {
    let rest = number
    while (rest > 1) {
      const prime = smallest[rest]
      parent[find(most + 1 + i)] = find(prime)
      while (rest > 1 && rest % prime === 0) rest /= prime
    }
  })

  const sizes = new Map<number, number>()
  let largest = 0
  robots.forEach((_, i) => {
    const group = find(most + 1 + i)
    const size = (sizes.get(group) ?? 0) + 1
    sizes.set(group, size)
    largest = Math.max(largest, size)
  })
  return `${sizes.size} ${largest}`
}
