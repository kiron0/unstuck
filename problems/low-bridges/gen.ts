function build(n: number, roads: number[][], trucks: number[][]) {
  return `${n} ${roads.length} ${trucks.length}\n${[...roads, ...trucks].map((line) => line.join(" ")).join("\n")}`
}

function list(length: number, next: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => next(i))
}

function road(random: Random, n: number, most: number) {
  const a = random(1, n)
  return [a, ((a + random(1, n - 1) - 1) % n) + 1, random(1, most)]
}

function small(random: Random) {
  const n = random(2, 7)
  const most = [4, 1000000000][random(0, 1)]
  return build(
    n,
    list(random(1, 9), () => road(random, n, most)),
    list(random(1, 8), () => [random(1, n), random(1, most)]),
  )
}

function large(random: Random) {
  const M = 1000000000
  return build(
    100000,
    list(100000, () => road(random, 100000, M)),
    list(100000, () => [random(1, 100000), random(1, M)]),
  )
}

function edges(random: Random) {
  const M = 1000000000
  const n = 100000
  const trucks = (most: number) => list(n, () => [random(1, n), random(1, most)])
  return [
    "2 1 1\n1 2 5\n1 5",
    "2 1 1\n1 2 5\n2 6",
    "2 2 2\n1 2 5\n2 1 3\n1 4\n2 3",
    build(n, list(n - 1, (i) => [i + 1, i + 2, i + 1]), trucks(n)),
    build(n, list(n - 1, (i) => [i + 1, i + 2, n - i]), trucks(n)),
    build(n, list(n - 1, (i) => [1, i + 2, M - i]), trucks(M)),
    build(n, list(n - 1, (i) => [(i + 2) >> 1, i + 2, random(1, 100)]), trucks(100)),
    build(2, list(n, () => [1, 2, random(1, M)]), list(n, () => [random(1, 2), random(1, M)])),
    build(300, list(400, () => road(random, 300, 50)), list(2000, () => [random(1, 300), random(1, 52)])),
    build(300, list(900, () => road(random, 300, M)), list(2000, () => [random(1, 300), random(1, M)])),
  ]
}
