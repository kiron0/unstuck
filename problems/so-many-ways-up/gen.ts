function build(peaks: number[]) {
  return `${peaks.length}\n${peaks.join(" ")}`
}

function walk(random: Random, n: number, highest: number) {
  return build(Array.from({ length: n }, () => random(1, highest)))
}

function small(random: Random) {
  return walk(random, random(1, 9), random(1, 10))
}

function large(random: Random) {
  return walk(random, 100000, 1000000000)
}

function edges(random: Random) {
  const n = 100000
  return [
    "1\n1000000000",
    build(Array.from({ length: n }, (_, i) => i + 1)),
    build(Array.from({ length: n }, (_, i) => n - i)),
    build(Array.from({ length: n }, () => 4)),
    build(Array.from({ length: n }, (_, i) => (i % 2 ? i : i + 3))),
    build(Array.from({ length: n }, (_, i) => Math.floor(i / 3) + 1)),
    build(Array.from({ length: n }, (_, i) => (i % 300) * 1000 + 1)),
    walk(random, n, 50),
    walk(random, 14, 9),
  ]
}
