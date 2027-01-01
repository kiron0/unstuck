function build(k: number, courses: number[][]) {
  return [[courses.length, k], ...courses].map((line) => line.join(" ")).join("\n")
}

function list(length: number, course: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => course(i))
}

function course(random: Random, top: number) {
  const t = random(1, top)
  return [random(1, t), t]
}

function small(random: Random) {
  const top = random(1, 30)
  return build(random(1, 6), list(random(1, 4), () => course(random, top)))
}

function large(random: Random) {
  return build(50000, list(50000, () => course(random, random(1, 50000))))
}

function edges(random: Random) {
  const n = 50000
  return [
    build(1, [[1, 1]]),
    build(7, [[2, 2], [5, 5]]),
    build(5, [[1, 3], [1, 3], [1, 3]]),
    build(4, [[1, 2], [2, 2], [1, 2]]),
    build(6, [[1, 200], [199, 200], [50, 100], [1, 2]]),
    build(n, [[1, n]]),
    build(n, list(n, () => [1, n])),
    build(n, list(n, () => [n, n])),
    build(n, list(n, (i) => [1, i + 1])),
    build(n, list(n, (i) => [n - i, n])),
    build(n, list(10, () => [1, random(49000, n)])),
    build(n, list(n, () => course(random, 5))),
    build(1, list(n, () => [random(1, 25000), random(49990, n)])),
  ]
}
