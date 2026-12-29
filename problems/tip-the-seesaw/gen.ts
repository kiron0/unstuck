function build(rock: number, stones: number[]) {
  return `${stones.length} ${Math.max(1, rock)}\n${stones.join(" ")}`
}

function some(random: Random, count: number, least: number, most: number) {
  return Array.from({ length: count }, () => random(least, most))
}

function total(stones: number[]) {
  return stones.reduce((sum, stone) => sum + stone, 0)
}

function small(random: Random) {
  const stones = some(random, random(1, 7), 1, random(1, 12))
  return build(random(1, 5) === 1 ? total(stones) : random(1, total(stones) + 2), stones)
}

function large(random: Random) {
  const stones = some(random, 18, 400000000, 1000000000)
  return build(Math.floor(total(stones) / 2), stones)
}

function edges(random: Random) {
  const top = 1000000000
  const row = Array.from({ length: 18 }, (_, i) => i + 1)
  const wide = some(random, 18, 1, top)
  const eight = some(random, 8, 1, top)
  return [
    "1 1\n1",
    "1 1\n2",
    "2 2\n1 1",
    build(total(row) - 1, row),
    build(total(row), row),
    build(90, row),
    build(20000000000, Array(18).fill(top)),
    build(17999999999, Array(18).fill(top)),
    build(total(wide) - 1, wide),
    build(Math.floor(total(wide) * 0.8), wide),
    build(1, wide),
    build(Math.floor(total(eight) / 2), eight),
    build(total(eight) - 1, eight),
    build(17, [1, 2, 3, 4, 5, 6, 7, 8]),
    build(20, [3, 3, 3, 3, 5, 5, 5]),
  ]
}
