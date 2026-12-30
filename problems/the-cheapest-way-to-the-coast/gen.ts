function build(prices: number[], tank: number, roads: number[][]) {
  return [`${prices.length} ${roads.length} ${tank}`, prices.join(" "), ...roads.map((road) => road.join(" "))].join("\n")
}

function mixed(random: Random, n: number, m: number, tank: number, price: number, need: number, near: number) {
  const prices = Array.from({ length: n }, () => random(1, price))
  const roads = Array.from({ length: n > 1 ? m : 0 }, () => {
    const one = random(1, n - 1)
    const other = random(one + 1, Math.min(n, one + near))
    const litres = random(1, need)
    return random(0, 1) ? [one, other, litres] : [other, one, litres]
  })
  return build(prices, tank, roads)
}

function small(random: Random) {
  const n = random(1, 6)
  const tank = random(1, 8)
  return mixed(random, n, random(0, 10), tank, random(1, 20), tank + 1, n)
}

function large(random: Random) {
  return mixed(random, 500, 5000, 100, 100, 40, 12)
}

function line(n: number, tank: number, need: number, price: (i: number) => number) {
  return build(Array.from({ length: n }, (_, i) => price(i)), tank, Array.from({ length: n - 1 }, (_, i) => [i + 1, i + 2, need]))
}

function edges(random: Random) {
  return [
    "1 0 1\n1",
    "2 0 100\n1 1",
    "2 1 100\n100 1\n2 1 100",
    line(500, 100, 100, () => 100),
    line(500, 100, 1, (i) => (i % 100 ? 100 : 1)),
    line(500, 100, 33, (i) => (i % 7) * 10 + 1),
    line(500, 99, 100, () => 1),
    mixed(random, 500, 5000, 100, 100, 100, 499),
    mixed(random, 500, 5000, 100, 100, 1, 2),
    mixed(random, 40, 80, 30, 100, 30, 5),
    mixed(random, 25, 60, 60, 20, 45, 4),
    line(60, 40, 13, (i) => ((i * 37) % 50) + 1),
  ]
}
