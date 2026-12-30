function build(letters: number[]) {
  return `${letters.length}\n${letters.join(" ")}`
}

function different(random: Random, n: number, most: number) {
  const chosen = new Set<number>()
  while (chosen.size < n) chosen.add(random(1, most))
  return [...chosen]
}

function small(random: Random) {
  const n = random(1, 10)
  return build(different(random, n, n + random(0, 30)))
}

function large(random: Random) {
  return build(different(random, 200000, 1000000000))
}

function edges(random: Random) {
  const n = 200000
  return [
    build([1000000000]),
    build(Array.from({ length: n }, (_, i) => i + 1)),
    build(Array.from({ length: n }, (_, i) => 1000000000 - i)),
    build(Array.from({ length: n }, (_, i) => (i % 2 ? n - (i >> 1) : 1 + (i >> 1)))),
    build(different(random, 2000, 2000)),
    build(different(random, 2000, 1000000000)),
  ]
}
