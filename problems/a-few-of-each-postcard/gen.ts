function box(random: Random, n: number, k: number, kinds: number, step: number) {
  const cards = Array.from({ length: n }, () => random(1, kinds) * step)
  return `${n} ${k}\n${cards.sort((one, other) => one - other).join(" ")}`
}

function small(random: Random) {
  const n = random(1, 12)
  return box(random, n, random(1, Math.min(n, 4)), random(1, 5), 1)
}

function large(random: Random) {
  return box(random, 200000, 3, 50000, 20000)
}

function edges(random: Random) {
  const n = 200000
  return [
    "1 1\n1000000000",
    box(random, n, 1, 1, 1),
    box(random, n, n, 1, 7),
    box(random, n, n / 2, 2, 1),
    box(random, n, 1, 1000000000, 1),
    box(random, n, 100, 1000, 1000000),
    box(random, 3000, 5, 400, 3),
  ]
}
