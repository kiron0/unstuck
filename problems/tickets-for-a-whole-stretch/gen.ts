function build(n: number, start: number, tickets: number[][]) {
  return [[n, tickets.length, start], ...tickets].map((line) => line.join(" ")).join("\n")
}

function list(length: number, ticket: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => ticket(i))
}

function ticket(random: Random, n: number, longest: number, price: number) {
  const left = random(1, n)
  return [random(1, 2), random(1, n), left, Math.min(n, left + random(0, longest)), random(1, price)]
}

function small(random: Random) {
  const n = random(1, 10)
  const longest = random(0, n)
  return build(
    n,
    random(1, n),
    list(random(1, 9), () => ticket(random, n, longest, 12)),
  )
}

function large(random: Random) {
  const n = 50000
  return build(
    n,
    random(1, n),
    list(n, () => ticket(random, n, n, 1000000000)),
  )
}

function edges(random: Random) {
  const n = 50000
  const top = 1000000000
  return [
    build(1, 1, [[1, 1, 1, 1, 5]]),
    build(2, 2, [[1, 1, 1, 2, 5]]),
    build(8, 3, [[2, 8, 1, 8, 4], [1, 8, 1, 8, 4]]),
    build(5, 5, [[2, 1, 4, 5, 7], [1, 1, 1, 5, 7], [2, 2, 1, 1, 1]]),
    build(n, 1, list(n - 1, (i) => [1 + (i % 2), i % 2 ? i + 2 : i + 1, i % 2 ? i + 1 : i + 2, i % 2 ? i + 1 : i + 2, top])),
    build(n, n, list(n - 1, (i) => [2, n - i - 1, n - i, n, top])),
    build(n, 1, list(n, (i) => [(i % 2) + 1, random(1, n), 2, n - 1, random(1, top)])),
    build(n, 1, list(n, (i) => [1, i + 1, Math.min(n, i + 2), n, n - i])),
    build(n, 7, list(n, () => ticket(random, n, 3, 100))),
    build(n, n, [[1, 1, 1, n, 1]]),
    build(150, 9, list(300, () => ticket(random, 150, 20, 500))),
    build(200, 1, list(200, () => ticket(random, 200, 200, top))),
  ]
}
