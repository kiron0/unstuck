function build(n: number, games: number[]) {
  return `${n} ${games.length}\n${games.join(" ")}`
}

function list(length: number, game: (i: number) => number) {
  return Array.from({ length }, (_, i) => game(i))
}

function small(random: Random) {
  const n = random(1, 12)
  return build(n, list(random(1, 25), () => random(1, n)))
}

function large(random: Random) {
  const n = random(1000, 200000)
  return build(n, list(200000, () => random(1, n)))
}

function edges(random: Random) {
  const n = 200000
  return [
    build(1, [1]),
    build(1, [1, 1, 1]),
    build(2, [2, 1, 2, 2]),
    build(3, [2, 3]),
    build(5, [5, 4, 3, 2, 1]),
    build(5, [1, 2, 3, 4, 5]),
    build(n, [n]),
    build(1, list(n, () => 1)),
    build(n, list(n, (i) => i + 1)),
    build(n, list(n, (i) => n - i)),
    build(n, list(n, () => n)),
    build(n, list(n, (i) => (i % 2 ? 1 : n))),
    build(1500, list(2000, () => random(1, 1500))),
  ]
}
