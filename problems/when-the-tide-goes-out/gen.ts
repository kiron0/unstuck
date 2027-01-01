function build(h: number, w: number, dry: (row: number, column: number) => number) {
  const rows = Array.from({ length: h }, (_, row) =>
    Array.from({ length: w }, (_, column) => (row + column === 0 ? 0 : dry(row, column))).join(" "),
  )
  return [`${h} ${w}`, ...rows].join("\n")
}

function small(random: Random) {
  const top = random(1, 12)
  return build(random(2, 4), random(2, 4), (row, column) => {
    const second = random(0, top)
    return row + column === 1 ? Math.min(second, random(0, 2)) : second
  })
}

function large(random: Random) {
  return build(400, 400, (row, column) => (row + column === 1 ? 1 : random(0, 1000000)))
}

function edges(random: Random) {
  const top = 1000000
  return [
    build(2, 2, () => 0),
    build(2, 2, () => 2),
    build(2, 2, (row) => (row ? 5 : 1)),
    build(2, 2, (row, column) => (row + column === 2 ? 4 : 1)),
    build(2, 3, (row, column) => (row ? 0 : column * 3)),
    build(400, 400, () => 0),
    build(400, 400, () => top),
    build(400, 400, (row, column) => (row + column === 1 ? 1 : top)),
    build(400, 400, (row, column) => row + column),
    build(400, 400, (row, column) => (row + column === 1 ? 0 : (row + column) * 3)),
    build(400, 400, (row, column) => (row % 2 === 0 || column === (row % 4 === 1 ? 399 : 0) ? 0 : top)),
    build(2, 400, (row, column) => (row + column === 1 ? 1 : random(0, 500))),
    build(12, 12, (row, column) => (row + column === 1 ? 1 : random(0, 60))),
  ]
}
