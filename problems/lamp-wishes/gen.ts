function build(n: number, wishes: number[][]) {
  return `${n} ${wishes.length}\n${wishes.map((pair) => pair.join(" ")).join("\n")}`
}

function wish(random: Random, n: number) {
  return random(1, n) * (random(0, 1) ? 1 : -1)
}

function fitting(random: Random, n: number, m: number, lean = 1) {
  const lamps = Array.from({ length: n + 1 }, () => random(0, 1))
  return build(
    n,
    Array.from({ length: m }, () => {
      while (true) {
        const pair = [wish(random, n), wish(random, n)]
        const good = pair.filter((value) => (value > 0 ? 1 : 0) === lamps[Math.abs(value)]).length
        if (good >= 1 && (lean === 1 || good === 1)) return pair
      }
    }),
  )
}

function small(random: Random) {
  const n = random(1, 6)
  const m = random(1, 2 * n)
  if (random(0, 1)) return fitting(random, n, m, random(1, 2))
  return build(n, Array.from({ length: m }, () => [wish(random, n), wish(random, n)]))
}

function large(random: Random) {
  return fitting(random, 1000, 10000, 2)
}

function edges(random: Random) {
  const list = (length: number, pair: (i: number) => number[]) => Array.from({ length }, (_, i) => pair(i))
  return [
    "1 1\n1 1",
    "1 1\n-1 -1",
    "1 1\n1 -1",
    "1 2\n1 1\n-1 -1",
    "2 2\n1 2\n1 -2",
    "3 4\n-1 2\n-2 3\n-3 1\n1 2",
    build(1000, list(999, (i) => [-(i + 1), i + 2])),
    build(1000, [...list(999, (i) => [i + 1, -(i + 2)]), [1000, 1000]]),
    build(1000, [...list(500, (i) => [i + 1, 501]), ...list(499, (i) => [-(i + 501), i + 502]), ...list(500, (i) => [-1000, i + 1]), ...list(8501, () => {
      const from = random(501, 999)
      return [-from, random(from + 1, 1000)]
    })]),
    build(1000, list(10000, () => [wish(random, 1000), wish(random, 1000)])),
    build(1000, list(900, () => [wish(random, 1000), wish(random, 1000)])),
    fitting(random, 12, 40, 2),
  ]
}
