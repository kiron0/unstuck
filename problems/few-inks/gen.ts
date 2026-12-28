function build(k: number, houses: number[]) {
  return `${houses.length} ${k}\n${houses.join(" ")}`
}

function small(random: Random) {
  const n = random(1, 12)
  const kinds = random(1, 6)
  return build(random(1, Math.min(n, 4)), Array.from({ length: n }, () => random(1, kinds)))
}

function large(random: Random) {
  return build(1000, Array.from({ length: 200000 }, () => random(1, 1500)))
}

function edges(random: Random) {
  const list = (value: (i: number) => number, n = 200000) => Array.from({ length: n }, (_, i) => value(i))
  return [
    build(1, [1000000000]),
    build(1, [1, 2]),
    build(2, [1, 2]),
    build(2, [1, 2, 1, 2, 1, 3]),
    build(1, list(() => 7)),
    build(200000, list((i) => i + 1)),
    build(1, list((i) => i + 1)),
    build(2, list((i) => (i < 199999 ? 1 + (i % 2) : 3))),
    build(2, list((i) => Math.floor(i / 700))),
    build(30, list(() => random(1, 40), 1200)),
    build(99999, list((i) => 1000000000 - (i % 100000))),
  ]
}
