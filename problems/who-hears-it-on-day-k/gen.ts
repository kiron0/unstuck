function build(random: Random, n: number, start: number, k: number, upper: (i: number) => number) {
  const names = Array.from({ length: n }, (_, i) => i + 1)
  const mix = (items: (number | string)[]) => {
    for (let i = items.length - 1; i > 0; i--) {
      const j = random(0, i)
      const item = items[i]
      items[i] = items[j]
      items[j] = item
    }
  }
  mix(names)
  const pairs = Array.from({ length: n - 1 }, (_, i) => {
    const ends = [names[i + 1], names[upper(i + 1)]]
    mix(ends)
    return ends.join(" ")
  })
  mix(pairs)
  return [`${n} ${names[start]} ${k}`, ...pairs].join("\n")
}

function small(random: Random) {
  const n = random(1, 14)
  const reach = random(1, 13)
  return build(random, n, random(0, n - 1), random(0, Math.min(n, 5)), (i) => random(Math.max(0, i - reach), i - 1))
}

function large(random: Random) {
  return build(random, 200000, random(0, 199999), random(8, 16), (i) => random(0, i - 1))
}

function edges(random: Random) {
  const n = 200000
  return [
    "1 1 0",
    "1 1 1",
    "2 2 1\n2 1",
    build(random, n, 0, n - 1, (i) => i - 1),
    build(random, n, n / 2, n / 2 - 1, (i) => i - 1),
    build(random, n, n / 2, n, (i) => i - 1),
    build(random, n, 0, 1, () => 0),
    build(random, n, 5, 2, () => 0),
    build(random, n, 5, 3, () => 0),
    build(random, n, n - 1, 34, (i) => (i - 1) >> 1),
    build(random, n, 0, 1000, (i) => Math.max(0, i - 150)),
    build(random, 60, 30, 6, (i) => random(Math.max(0, i - 6), i - 1)),
  ]
}
