function build(houses: number[][]) {
  return [houses.length, ...houses.map((house) => house.join(" "))].join("\n")
}

function town(random: Random, n: number, wide: number, longest: number, tallest: number) {
  return build(Array.from({ length: n }, () => {
    const left = random(0, wide - 1)
    return [left, Math.min(wide, left + random(1, longest)), random(1, tallest)]
  }))
}

function small(random: Random) {
  const wide = random(2, 14)
  return town(random, random(1, 8), wide, random(1, wide), random(1, 7))
}

function large(random: Random) {
  return town(random, 100000, 1000000000, 1000000, 1000000000)
}

function edges(random: Random) {
  const n = 100000
  const all = 1000000000
  return [
    `1\n0 ${all} ${all}`,
    build(Array.from({ length: n }, (_, i) => [i, i + 1, 5])),
    build(Array.from({ length: n }, (_, i) => [i, 2 * n - i, i + 1])),
    build(Array.from({ length: n }, (_, i) => [i, 2 * n - i, n - i])),
    build(Array.from({ length: n }, (_, i) => [i, n + i, n - i])),
    build(Array.from({ length: n }, (_, i) => [3 * i, 3 * i + 2, (i % 7) + 1])),
    town(random, n, all, all, all),
    town(random, n, 1000, 30, 10),
    town(random, 2000, 3000, 100, 100),
  ]
}
