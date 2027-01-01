function build(n: number, streets: number[][]) {
  return [[n, streets.length], ...streets].map((line) => line.join(" ")).join("\n")
}

function list(length: number, street: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => street(i))
}

function small(random: Random) {
  const n = random(1, 5)
  return build(n, list(random(0, n + 3), () => [random(1, n), random(1, n)]))
}

function large(random: Random) {
  const n = 100000
  return build(n, list(150000, () => [random(1, n), random(1, n)]))
}

function edges(random: Random) {
  const n = 100000
  return [
    "1 0",
    build(1, [[1, 1]]),
    build(2, [[1, 2], [1, 2], [2, 2]]),
    build(2, [[1, 2], [2, 1]]),
    build(5, [[1, 2], [3, 2], [4, 2], [5, 2]]),
    build(5, [[1, 3], [2, 3], [3, 4], [3, 5]]),
    `${n} 0`,
    build(n, list(n - 1, (i) => [i + 1, i + 2])),
    build(n, list(n, (i) => [((i + 1) % n) + 1, i + 1])),
    build(n, list(n - 1, (i) => [1, i + 2])),
    build(n, list(n - 1, (i) => [i + 2, 1])),
    build(n, list(200000, () => [random(1, 50000), random(50001, n)])),
    build(n, list(200000, (i) => (i % 2 ? [(i + 1) / 2, random(1, n)] : [random(1, n), i / 2 + 1]))),
    build(n, list(200000, () => [random(1, 300), random(1, 300)])),
  ]
}
