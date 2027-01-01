function build(n: number, limit: number, paths: number[][]) {
  const lines = paths.map(([a, b, count]) => `${a} ${a === b ? (a % n) + 1 : b} ${count}`)
  return [`${n} ${lines.length} ${limit}`, ...lines].join("\n")
}

function list(length: number, path: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => path(i))
}

function small(random: Random) {
  const n = random(1, 7)
  const most = [1, 4, 12][random(0, 2)]
  const m = n === 1 ? 0 : random(0, 10)
  return build(n, random(0, 3 * most + 3), list(m, () => [random(1, n), random(1, n), random(0, most)]))
}

function large(random: Random) {
  const n = 100000
  return build(n, random(3000000, 9000000), list(200000, () => [random(1, n), random(1, n), random(0, 1000000)]))
}

function edges(random: Random) {
  const n = 100000
  const most = 1000000
  return [
    "1 0 0",
    "1 0 1000000000",
    "2 1 0\n1 2 0",
    "2 1 1\n1 2 0",
    "2 1 1000000000\n1 2 1000000",
    "2 2 5\n1 2 4\n2 1 8",
    "3 1 50\n2 3 7",
    build(n, 1000000000, list(n - 1, (i) => [i + 1, i + 2, most])),
    build(n, 1000000000, list(200000, () => [random(1, n), random(1, n), most])),
    build(n, 999, list(200000, () => [random(1, n), random(1, n), 0])),
    build(n, 40000, list(n - 1, (i) => [i + 2, i + 1, 0])),
    build(n, 700000, list(n - 1, (i) => [1, i + 2, random(0, most)])),
    build(300, 200, list(800, () => [random(1, 300), random(1, 300), random(0, 90)])),
    build(300, 1000, list(310, () => [random(1, 300), random(1, 300), random(0, 300)])),
  ]
}
