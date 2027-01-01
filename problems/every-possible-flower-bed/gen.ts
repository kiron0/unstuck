function build(h: number, w: number, free: (row: number, column: number) => boolean) {
  const rows = Array.from({ length: h }, (_, row) =>
    Array.from({ length: w }, (_, column) => (free(row, column) ? "." : "#")).join(""),
  )
  return [`${h} ${w}`, ...rows].join("\n")
}

function small(random: Random) {
  const share = random(30, 100)
  return build(random(1, 6), random(1, 6), () => random(1, 100) <= share)
}

function large(random: Random) {
  return build(1000, 1000, () => random(1, 100) <= 95)
}

function edges(random: Random) {
  return [
    build(1, 1, () => true),
    build(1, 1, () => false),
    build(3, 1, (row) => row !== 1),
    build(1, 7, (_, column) => column !== 3),
    build(8, 8, () => true),
    build(1000, 1000, () => true),
    build(1000, 1000, () => false),
    build(1000, 1000, (row, column) => row >= column),
    build(1000, 1000, (row, column) => row + column >= 999),
    build(1000, 1000, (row, column) => (row + column) % 2 === 0),
    build(1, 1000, () => true),
    build(1000, 1, () => true),
    build(1000, 1000, () => random(1, 1000) > 1),
  ]
}
