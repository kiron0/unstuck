function board(n: number, side: (left: number) => number) {
  return `${n}\n${Array.from({ length: n - 1 }, (_, i) => side(n - 1 - i)).join(" ")}`
}

function small(random: Random) {
  const most = random(1, 9)
  return board(random(2, 10), (left) => random(1, Math.min(left, most)))
}

function large(random: Random) {
  return board(200000, (left) => random(1, left))
}

function edges(random: Random) {
  const n = 200000
  return [
    "2\n1",
    board(n, () => 1),
    board(n, (left) => left),
    board(n, (left) => Math.min(left, 6)),
    board(n, (left) => (left % 2 ? 1 : left)),
    board(n, (left) => random(1, Math.min(left, 1000))),
    board(60, (left) => random(1, left)),
    board(60, (left) => left),
  ]
}
