function build(colours: number[]) {
  return `${colours.length}\n${colours.join(" ")}`
}

function fence(random: Random, n: number, most: number) {
  return Array.from({ length: n }, () => random(1, most))
}

function small(random: Random) {
  return build(fence(random, random(1, 9), random(1, 4)))
}

function large(random: Random) {
  return build(fence(random, 3000, 4))
}

function edges(random: Random) {
  const n = 3000
  const half = fence(random, n / 2, 1000000000)
  return [
    build([1000000000]),
    build([1, 2]),
    build(Array.from({ length: n }, (_, i) => i + 1)),
    build(Array.from({ length: n }, () => 5)),
    build([...half, ...[...half].reverse()]),
    build([...half, ...half]),
    build(Array.from({ length: n }, (_, i) => (i % 2) + 1)),
    build(fence(random, n, 1000000000)),
    build(fence(random, 13, 3)),
  ]
}
