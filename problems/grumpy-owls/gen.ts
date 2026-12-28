function build(n: number, tree: (row: number, column: number) => boolean) {
  return `${n}\n${Array.from({ length: n }, (_, row) => Array.from({ length: n }, (_, column) => (tree(row, column) ? "T" : ".")).join("")).join("\n")}`
}

function small(random: Random) {
  const gaps = [0, 10, 25][random(0, 2)]
  return build(random(1, 7), () => random(1, 100) > gaps)
}

function large() {
  return build(12, () => true)
}

function edges(random: Random) {
  return [
    build(1, () => true),
    build(1, () => false),
    build(2, () => true),
    build(3, () => true),
    build(4, () => true),
    build(8, () => true),
    build(8, () => false),
    build(8, (row) => row !== 7),
    build(12, (row) => row !== 11),
    build(12, (row, column) => (row + column) % 2 === 0),
    build(12, (row, column) => column === (row < 6 ? 2 * row + 1 : 2 * row - 12)),
    build(12, () => random(1, 100) > 10),
  ]
}
