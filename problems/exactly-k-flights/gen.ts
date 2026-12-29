function flight(random: Random, n: number, most: number) {
  const a = random(1, n)
  return [a, ((a + random(1, n - 1) - 1) % n) + 1, random(1, most)]
}

function build(n: number, k: number, flights: number[][]) {
  return `${n} ${flights.length} ${k}\n${flights.map((one) => one.join(" ")).join("\n")}`
}

function small(random: Random) {
  const n = random(2, 6)
  const most = [5, 1000000][random(0, 1)]
  return build(n, random(1, [4, 20, 3000][random(0, 2)]), Array.from({ length: random(1, 12) }, () => flight(random, n, most)))
}

function large(random: Random) {
  return build(80, random(900000000, 1000000000), Array.from({ length: 6000 }, () => flight(random, 80, 1000000)))
}

function edges(random: Random) {
  const list = (length: number, next: (i: number) => number[]) => Array.from({ length }, (_, i) => next(i))
  const K = 1000000000
  return [
    "2 1 1\n1 2 1",
    "2 1 2\n1 2 1",
    "2 1 1\n2 1 1",
    "2 2 999999999\n1 2 1000000\n2 1 1000000",
    `2 2 ${K}\n1 2 1000000\n2 1 1000000`,
    build(80, 536870911, list(6000, () => flight(random, 80, 1000000))),
    build(80, K, list(80, (i) => [i + 1, ((i + 1) % 80) + 1, random(1, 1000000)])),
    build(80, 999999999, [...list(79, (i) => [i + 1, i + 2, 1000000]), [80, 78, 1000000], [80, 1, 1]]),
    build(79, K, list(3000, () => flight(random, 79, 10))),
    build(80, 200, list(6000, () => flight(random, 80, 1000000))),
    build(30, 3000, list(90, () => flight(random, 30, 1000))),
  ]
}
