function build(h: number, w: number, coins: (y: number, x: number) => number) {
  const rows = Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => coins(y, x)).join(" "))
  return `${h} ${w}\n${rows.join("\n")}`
}

function small(random: Random) {
  const [h, w] = [[1, 1], [1, 4], [4, 1], [2, 2], [2, 2], [2, 2], [1, 5], [3, 1], [2, 3], [3, 2]][random(0, 9)]
  const empty = random(0, 2)
  return build(h, w, (y, x) => (y + x < empty ? 0 : random(0, h * w === 6 && x + y === 0 ? 0 : 3)))
}

function large(random: Random) {
  const empty = random(0, 150)
  return build(100, 100, (y, x) => (y + x < empty ? 0 : random(0, 1000000)))
}

function edges(random: Random) {
  return [
    "1 1\n0",
    "1 1\n7",
    "1 3\n0 0 2",
    "3 1\n0\n3\n1",
    "2 2\n0 3\n3 0",
    "2 2\n0 1\n2 0",
    "2 3\n0 2 1\n2 3 3",
    "3 3\n0 0 1\n0 2 0\n3 0 0",
    "3 3\n0 0 5\n0 5 0\n5 0 9",
    build(100, 100, () => 0),
    build(100, 100, () => 1000000),
    build(100, 100, (y, x) => (y + x === 99 ? y + 1 : 0)),
    build(100, 100, (y, x) => (y + x === 99 ? random(0, 1000000) : y + x < 99 ? 0 : 5)),
    build(100, 99, (y, x) => (y === 99 && x === 98 ? 1000000 : 0)),
    build(1, 100, (_, x) => (x < 50 ? 0 : 1000000)),
  ]
}
