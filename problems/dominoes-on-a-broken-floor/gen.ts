function build(h: number, w: number, tile: (row: number, column: number) => boolean) {
  const rows = Array.from({ length: h }, (_, row) =>
    Array.from({ length: w }, (_, column) => (tile(row, column) ? "." : "#")).join(""),
  )
  return [`${h} ${w}`, ...rows].join("\n")
}

function small(random: Random) {
  const chance = random(40, 100)
  return build(random(1, 4), random(1, 4), () => random(1, 100) <= chance)
}

function large(random: Random) {
  return build(60, 60, () => random(1, 100) <= 70)
}

function edges(random: Random) {
  return [
    build(1, 1, () => true),
    build(1, 1, () => false),
    build(1, 2, () => true),
    build(2, 1, () => true),
    build(3, 3, (row, column) => row !== 1 || column !== 1),
    build(4, 4, (row, column) => (row + column) % 6 !== 0),
    build(60, 60, () => true),
    build(60, 60, () => false),
    build(1, 60, () => random(1, 10) > 1),
    build(60, 1, () => random(1, 10) > 1),
    build(60, 60, (row, column) => (row + column) % 2 === 0),
    build(60, 60, (row, column) => row % 2 === 0 || column === (row % 4 === 1 ? 59 : 0)),
    build(59, 59, (row, column) => row % 2 === 0 || column % 2 === 0),
    build(60, 60, (row, column) => (row % 3 !== 2 || column % 7 === 0) && random(1, 20) > 1),
    build(60, 60, () => random(1, 100) <= 50),
  ]
}
