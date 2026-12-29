function build(n: number, win: (i: number) => number, left: (i: number, j: number) => number) {
  const games = Array.from({ length: n }, () => Array<number>(n).fill(0))
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) games[i][j] = games[j][i] = left(i, j)
  }
  return `${n}\n${Array.from({ length: n }, (_, i) => win(i)).join(" ")}\n${games.map((line) => line.join(" ")).join("\n")}`
}

function small(random: Random) {
  const most = random(0, 3)
  const spread = random(0, 6)
  return build(random(1, 5), () => random(0, spread), () => random(0, most))
}

function large(random: Random) {
  return build(20, () => random(0, 160), () => random(0, 50))
}

function edges(random: Random) {
  return [
    "1\n0\n0",
    "1\n1000\n0",
    "2\n3 3\n0 0\n0 0",
    "2\n0 50\n0 50\n50 0",
    build(20, () => 0, () => 50),
    build(20, (i) => (i ? 0 : 1000), () => 50),
    build(20, (i) => (i < 19 ? 500 : 475), (i) => (i === 19 ? 0 : 1)),
    build(20, (i) => (i < 19 ? 500 : 509), (i) => (i === 19 ? 0 : 1)),
    build(20, (i) => (i < 19 ? 500 : 508), (i) => (i === 19 ? 0 : 1)),
    build(20, () => random(0, 90), () => (random(0, 3) ? 0 : random(1, 50))),
    build(20, (i) => 20 * i, (i, j) => (Math.abs(i - j) < 4 ? 50 : 2)),
    build(4, () => random(0, 40), () => random(5, 50)),
    build(4, () => random(20, 60), () => random(5, 50)),
    build(5, () => random(0, 12), () => random(2, 7)),
  ]
}
