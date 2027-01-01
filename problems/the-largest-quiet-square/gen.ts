function build(h: number, w: number, limit: number, ants: (row: number, column: number) => number) {
  const rows = Array.from({ length: h }, (_, row) => Array.from({ length: w }, (_, column) => ants(row, column)).join(" "))
  return [`${h} ${w} ${limit}`, ...rows].join("\n")
}

function small(random: Random) {
  const top = random(1, 6)
  return build(random(1, 7), random(1, 7), random(0, 30), () => random(0, top))
}

function large(random: Random) {
  return build(800, 800, random(1000000, 60000000), () => random(0, 1000))
}

function edges(random: Random) {
  const top = 1000
  return [
    build(1, 1, 0, () => 0),
    build(1, 1, 0, () => 1),
    build(3, 3, 6, () => 2),
    build(1, 9, 5, (_, column) => column),
    build(800, 800, 1000000 * top, () => top),
    build(800, 800, 640000 * top, () => top),
    build(800, 800, 640000 * top - 1, () => top),
    build(800, 800, 0, () => 0),
    build(800, 800, 999, () => top),
    build(800, 800, 0, (row, column) => Number(row === 400 && column === 400)),
    build(800, 800, 250000, (row, column) => (row > 200 && column > 300 ? 1 : top)),
    build(1, 800, 500, () => random(0, top)),
    build(800, 3, 4000, () => random(0, top)),
    build(20, 20, 700, () => random(0, 20)),
  ]
}
