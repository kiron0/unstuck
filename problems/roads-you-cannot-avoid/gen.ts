function build(n: number, roads: number[][]) {
  return [`${n} ${roads.length}`, ...roads.map((road) => road.join(" "))].join("\n")
}

function small(random: Random) {
  const n = random(2, 6)
  const most = random(1, 5)
  const roads: number[][] = []
  for (let place = 2; place <= n; place++) roads.push([random(1, place - 1), place, random(1, most)])
  for (let i = random(0, 7); i > 0; i--) {
    const a = random(1, n - 1)
    roads.push([random(a + 1, n), a, random(1, most)])
  }
  return build(n, roads)
}

function town(random: Random, n: number, m: number, reach: number, most: number) {
  return build(n, Array.from({ length: m }, (_, i) => {
    if (i < n - 1) return [i + 1, i + 2, random(1, most)]
    const a = random(1, n - 1)
    return [a, random(a + 1, Math.min(n, a + reach)), random(1, most)]
  }))
}

function large(random: Random) {
  return town(random, 100000, 200000, 3, 3)
}

function edges(random: Random) {
  const list = (length: number, road: (i: number) => number[]) => Array.from({ length }, (_, i) => road(i))
  const blocks = list(199998, (i) => {
    const block = Math.floor(i / 6)
    const a = 3 * block + 1
    return [[a, a + 1, 2], [a + 1, a + 3, 3], [a, a + 2, 1], [a + 2, a + 3, 4], [a, a + 3, 5], [a + 1, a + 2, 9]][i % 6]
  })
  return [
    "2 1\n1 2 10000",
    "2 1\n2 1 1",
    build(100000, list(99999, (i) => [i + 2, i + 1, 10000])),
    build(100000, [...list(99999, (i) => [i + 1, i + 2, 1]), [1, 99999, 10000]]),
    build(5000, [...list(4999, (i) => [i + 1, i + 2, 2]), [1, 5000, 9998]]),
    build(2, list(200000, (i) => [1 + (i % 2), 2 - (i % 2), 7])),
    build(100000, blocks),
    build(1000, list(200000, (i) => (i < 999 ? [i + 1, i + 2, 5] : [1 + (i % 998), 3 + (i % 998), 10]))),
    town(random, 100000, 200000, 40, 10000),
    town(random, 600, 200000, 30, 40),
    town(random, 8, 14, 7, 4),
  ]
}
