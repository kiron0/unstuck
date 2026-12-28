function build(random: Random, n: number, k: number, most: number, closed: number) {
  const prices = Array.from({ length: n }, () => (random(1, 100) <= closed ? -1 : random(1, most)))
  return `${n} ${k}\n${prices.join(" ")}`
}

function small(random: Random) {
  const n = random(1, 14)
  return build(random, n, random(1, Math.min(n, 5)), [3, 20, 1000000000][random(0, 2)], [0, 15, 40][random(0, 2)])
}

function large(random: Random) {
  return build(random, 200000, 5000, 1000000000, 10)
}

function edges(random: Random) {
  const list = (n: number, k: number, price: (i: number) => number) => `${n} ${k}\n${Array.from({ length: n }, (_, i) => price(i + 1)).join(" ")}`
  return [
    "1 1\n7",
    "1 1\n-1",
    "2 1\n-1 5",
    "2 2\n-1 5",
    "3 3\n1 1 -1",
    "4 2\n9 -1 9 9",
    "5 1\n1 2 3 4 5",
    list(200000, 1, () => 1000000000),
    list(200000, 200000, (i) => i),
    list(200000, 100000, (i) => 200001 - i),
    list(200000, 1000, (i) => (i % 1000 ? -1 : 1000000000)),
    list(200000, 2, (i) => (i % 2 ? 1 : 1000)),
    build(random, 3000, 40, 100, 80),
  ]
}
