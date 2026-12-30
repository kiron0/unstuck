function build(k: number, people: number[][]) {
  return `${people.length} ${k}\n${people.map((person) => person.join(" ")).join("\n")}`
}

function some(random: Random, n: number, baskets: number, wish: number) {
  return Array.from({ length: n }, () => [random(1, baskets), random(1, wish)])
}

function small(random: Random) {
  const n = random(1, 9)
  return build(random(1, n), some(random, n, random(1, 10), random(1, 30)))
}

function large(random: Random) {
  return build(1000, some(random, 100000, 10000, 1000000))
}

function edges(random: Random) {
  const n = 100000
  return [
    "1 1\n1 1",
    "1 1\n10000 1000000",
    "2 1\n3 7\n7 3",
    build(n, some(random, n, 10000, 1000000)),
    build(n, Array.from({ length: n }, () => [10000, 1000000])),
    build(n / 2, Array.from({ length: n }, (_, i) => [(i % 10000) + 1, 100 * ((i % 10000) + 1)])),
    build(n / 2, Array.from({ length: n }, (_, i) => [10000 - (i % 10000), (i % 1000000) + 1])),
    build(1, some(random, n, 10000, 1000000)),
    build(100, some(random, 1200, 10000, 1000000)),
    build(1100, some(random, 1200, 10000, 1000)),
    build(3, some(random, 1200, 50, 1000000)),
    build(400, Array.from({ length: 1200 }, () => {
      const baskets = random(1, 10000)
      return [baskets, Math.min(1000000, baskets * random(20, 60) + random(0, 50))]
    })),
  ]
}
