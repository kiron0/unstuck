function build(k: number, players: number[]) {
  return `${players.length} ${k}\n${players.join(" ")}`
}

function list(length: number, player: (i: number) => number) {
  return Array.from({ length }, (_, i) => player(i))
}

function small(random: Random) {
  const top = 2 ** random(1, 7)
  return build(random(0, top), list(random(1, 8), () => (random(1, 9) === 1 ? random(0, 10 ** 10) : random(0, top))))
}

function large(random: Random) {
  return build(random(10 ** 9, 10 ** 10), list(100000, () => random(0, 10 ** 10)))
}

function edges(random: Random) {
  const n = 100000
  const top = 10 ** 10
  return [
    build(0, [0]),
    build(0, [5, 6]),
    build(3, [3]),
    build(4, [0, 0, 4]),
    build(1, [top]),
    build(top, [0]),
    build(top, [top]),
    build(2 ** 33, [2 ** 33 - 1]),
    build(2 ** 33 - 1, [0, 1, 2 ** 33]),
    build(top, list(n, () => 0)),
    build(top, list(n, () => top)),
    build(0, list(n, () => top)),
    build(2 ** 32, list(n, (i) => (i % 3 === 0 ? 2 ** 32 : 0))),
    build(500, list(300, () => random(0, 1000))),
  ]
}
