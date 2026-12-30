function build(k: number, parcels: number[]) {
  return `${parcels.length} ${k}\n${parcels.join(" ")}`
}

function row(random: Random, n: number, most: number) {
  return Array.from({ length: n }, () => random(1, most))
}

function small(random: Random) {
  const n = random(1, 12)
  return build(random(1, n), row(random, n, random(1, 15)))
}

function large(random: Random) {
  return build(500, row(random, 5000, 5000))
}

function edges(random: Random) {
  return [
    build(1, [5000]),
    build(1, Array.from({ length: 5000 }, () => 5000)),
    build(500, Array.from({ length: 5000 }, () => 5000)),
    build(500, row(random, 500, 5000)),
    build(500, Array.from({ length: 5000 }, (_, i) => i + 1)),
    build(499, Array.from({ length: 5000 }, (_, i) => (i % 100 ? 1 : 5000))),
    build(12, row(random, 150, 5000)),
    build(60, row(random, 150, 3)),
  ]
}
