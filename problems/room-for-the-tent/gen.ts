function build(n: number, m: number, square: (row: number, col: number) => boolean) {
  const rows = Array.from({ length: n }, (_, row) => Array.from({ length: m }, (_, col) => (square(row, col) ? "#" : ".")).join(""))
  return `${n} ${m}\n${rows.join("\n")}`
}

function small(random: Random) {
  const trees = random(0, 6)
  return build(random(1, 7), random(1, 7), () => random(0, 9) < trees)
}

function large(random: Random) {
  return build(1000, 1000, () => random(0, 199) === 0)
}

function edges(random: Random) {
  return [
    "1 1\n#",
    "1 1\n.",
    "1 6\n..#...",
    "4 1\n.\n#\n.\n.",
    build(1000, 1000, () => false),
    build(1000, 1000, () => true),
    build(1000, 1000, (row, col) => row + col < 1000),
    build(1000, 1000, (row, col) => row < col),
    build(1000, 1000, (row, col) => (row + col) % 2 === 0),
    build(1, 1000, () => random(0, 99) === 0),
    build(1000, 1, () => random(0, 99) === 0),
    build(50, 50, () => random(0, 9) === 0),
    build(40, 60, () => random(0, 39) === 0),
  ]
}
