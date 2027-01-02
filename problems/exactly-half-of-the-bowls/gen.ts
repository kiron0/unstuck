function build(bowls: number[]) {
  return `${bowls.length}\n${bowls.join(" ")}`
}

function list(length: number, cherries: (i: number) => number) {
  return Array.from({ length }, (_, i) => cherries(i))
}

function mix(random: Random, bowls: number[]) {
  const result = [...bowls]
  for (let i = result.length - 1; i > 0; i--) {
    const j = random(0, i)
    const item = result[i]
    result[i] = result[j]
    result[j] = item
  }
  return result
}

function small(random: Random) {
  const kind = random(0, 2)
  if (kind === 0) return build(list(2, () => random(1, 12)))
  if (kind === 1) return build(list(4, () => random(1, 5)))
  return build(list(6, () => random(1, 2)))
}

function large(random: Random) {
  const top = 1000000000
  const n = 2 * random(50000, 100000)
  const smallest = random(1, top - 1)
  const count = n / 2 + random(-2, 2)
  return build(mix(random, list(n, (i) => (i < count ? smallest : random(smallest + 1, top)))))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    build([1, 1]),
    build([1, 2]),
    build([top, top]),
    build([top, 1]),
    build([1, 1, 1, 2]),
    build([1, 1, 2, 2]),
    build([1, 2, 2, 2]),
    build([4, 3, 3, 4]),
    build(list(n, () => top)),
    build(list(n, (i) => i + 1)),
    build(mix(random, list(n, (i) => (i < n / 2 ? 5 : top)))),
    build(mix(random, list(n, (i) => (i <= n / 2 ? 5 : top)))),
  ]
}
