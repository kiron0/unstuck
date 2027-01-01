function build(games: number[][]) {
  return [games.length, ...games.flatMap((piles) => [piles.length, piles.join(" ")])].join("\n")
}

function list<T>(length: number, item: (i: number) => T) {
  return Array.from({ length }, (_, i) => item(i))
}

function small(random: Random) {
  return build(
    list(random(1, 4), () => {
      const n = random(1, 4)
      return list(n, () => random(1, [12, 9, 5, 4][n - 1]))
    }),
  )
}

function large(random: Random) {
  return build(list(2, () => list(100000, () => random(1, 1000000000))))
}

function edges(random: Random) {
  const top = 1000000000
  return [
    build([[1]]),
    build([[2]]),
    build([[top]]),
    build([[3, 3], [3, 4], [4, 6], [5, 5]]),
    build([[2, 1, 1], [3, 1, 1], [4, 1, 1], [2, 2, 2]]),
    build([[top, top], [top, top - 2], [top, top - 1, 1]]),
    build([list(100000, () => 1), list(99999, () => 1)]),
    build([[100000, ...list(99999, () => 1)], [99998, ...list(99998, () => 1)]]),
    build([list(100000, () => top)]),
    build(list(1000, () => list(random(1, 3), () => random(1, 6)))),
    build(list(40, () => list(3, () => random(1, 8)))),
  ]
}
