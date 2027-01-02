function build(games: number[][]) {
  return `${games.length}\n${games.map((game) => game.join(" ")).join("\n")}`
}

function list(length: number, game: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => game(i))
}

function small(random: Random) {
  return build(list(random(1, 20), () => [random(1, 60), random(3, 15)]))
}

function large(random: Random) {
  const top = 1000000000
  return build(
    list(100000, () => {
      const k = 3 * random(1, 30000)
      return random(0, 1) ? [random(1, top), random(3, top)] : [random(1, Math.floor(top / (k + 1))) * (k + 1) - random(0, 3), k]
    }),
  )
}

function edges() {
  const top = 1000000000
  return [
    build([[1, 3]]),
    build([[3, 3]]),
    build([[7, 3]]),
    build([[6, 6], [7, 6], [13, 6], [14, 6]]),
    build([[top, top]]),
    build([[top, 3]]),
    build([[top - 1, top - 1], [top, top - 1]]),
    build([[1, top], [2, top], [3, top]]),
    build(list(300, (i) => [i + 1, 9])),
    build(list(300, (i) => [i + 1, 10])),
    build(list(400, (i) => [Math.floor(i / 20) + 1, (i % 20) + 3])),
    build(list(100000, () => [top, top])),
  ]
}
