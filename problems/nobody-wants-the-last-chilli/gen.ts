function build(games: number[][]) {
  return [games.length, ...games.flatMap((bowls) => [bowls.length, bowls.join(" ")])].join("\n")
}

function row(random: Random, n: number, most: number) {
  return Array.from({ length: n }, () => random(1, most))
}

function small(random: Random) {
  return build(Array.from({ length: random(1, 5) }, () => {
    const most = random(1, 6)
    return row(random, random(1, most === 1 ? 9 : 4), most)
  }))
}

function large(random: Random) {
  return build([row(random, 200000, 1000000000)])
}

function edges(random: Random) {
  const twins = row(random, 100000, 1000000000)
  return [
    build([[1]]),
    build([[1000000000]]),
    build([[1, 1]]),
    build([Array.from({ length: 200000 }, () => 1)]),
    build([Array.from({ length: 199999 }, () => 1)]),
    build([[...Array.from({ length: 199999 }, () => 1), 2]]),
    build([[...twins, ...twins]]),
    build(Array.from({ length: 1000 }, () => row(random, 200, random(1, 3)))),
    build(Array.from({ length: 1000 }, () => row(random, random(1, 3), 3))),
  ]
}
