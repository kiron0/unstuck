function build(favourite: number[]) {
  return `${favourite.length}\n${favourite.join(" ")}`
}

function list(n: number, favourite: (i: number) => number) {
  return Array.from({ length: n }, (_, i) => favourite(i + 1))
}

function other(random: Random, n: number, person: number, low = 1) {
  const pick = random(low, n - 1)
  return pick >= person ? pick + 1 : pick
}

function small(random: Random) {
  const n = random(2, 7)
  return build(list(n, (i) => (random(0, 2) ? other(random, n, i) : i === 1 ? 2 : i - 1)))
}

function large(random: Random) {
  const n = 200000
  const reach = random(1, 20)
  const pairs = random(1, 50)
  return build(list(n, (i) => (i <= 2 * pairs ? (i % 2 ? i + 1 : i - 1) : random(Math.max(1, i - reach), i - 1))))
}

function edges(random: Random) {
  const n = 200000
  return [
    build([2, 1]),
    build([2, 3, 1]),
    build([2, 1, 4, 3]),
    build([2, 1, 1, 1, 1]),
    build([2, 1, 2, 1, 3, 4]),
    build([2, 3, 1, 5, 4, 4, 5]),
    build([2, 3, 4, 1, 1, 5, 7, 6]),
    build(list(n, (i) => (i === n ? 1 : i + 1))),
    build(list(n, (i) => (i === 1 ? 2 : i - 1))),
    build(list(n, (i) => (i % 2 ? i + 1 : i - 1))),
    build(list(n, (i) => (i % 3 ? (i === n ? i - 1 : i + 1) : i - 2))),
    build(list(n, (i) => (i === 1 ? 2 : 1))),
    build(list(n, (i) => (i < 3 ? 3 - i : i - 2))),
    build(list(n, (i) => other(random, n, i))),
    build(list(n, (i) => (i === n ? n - 1 : random(i + 1, Math.min(n, i + 3))))),
  ]
}
